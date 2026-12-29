import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { OrderListPage } from "../pages/order/OrderListPage";
import { useUpdateOrderMutation } from "../services/order";
import { useFilters } from "../customHooks/useFilters";

function setup(element, path) {
  const router = createMemoryRouter([{ path: "*", element }], {
    initialEntries: [path],
  });
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: Infinity } },
  });
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return router;
}

beforeEach(() => vi.stubGlobal("fetch", vi.fn()));
afterEach(() => vi.unstubAllGlobals());

test("loads the URL filters immediately, appends distinct rows and restores them on Back", async () => {
  fetch.mockImplementation(async (url) => {
    const params = url.searchParams;
    if (!params.has("search"))
      return Response.json({ data: [{ id: 3, order_id: "All results" }] });
    const first = { id: 1, order_id: "Order A" };
    return Response.json(
      params.get("cursor") === "0"
        ? { data: [first], nextCursor: "abc+123", hasMore: true }
        : {
            data: [first, { id: 2, order_id: "Order B" }],
            nextCursor: "abc+123",
            hasMore: true,
          },
    );
  });
  const router = setup(
    <OrderListPage />,
    "/orders?status=0&search=A%26B&tab=other",
  );
  expect(await screen.findByText("Order A")).toBeVisible();
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(Object.fromEntries(fetch.mock.calls[0][0].searchParams)).toEqual({
    status: "0",
    search: "A&B",
    cursor: "0",
    pagination: "25",
  });
  fireEvent.click(screen.getByRole("button", { name: "Load more" }));
  expect(await screen.findByText("Order B")).toBeVisible();
  expect(screen.getAllByText("Order A")).toHaveLength(1);
  expect(fetch.mock.calls[1][0].searchParams.get("cursor")).toBe("abc+123");
  expect(screen.queryByText("Load more")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
  expect(await screen.findByText("All results")).toBeVisible();
  expect(router.state.location.search).toBe("?status=0&tab=other");
  expect(fetch.mock.calls[2][0].searchParams.get("cursor")).toBe("0");
  await act(() => router.navigate(-1));
  expect(await screen.findByDisplayValue("A&B")).toBeVisible();
  expect(screen.getByText("Order B")).toBeVisible();
});

test("an order mutation refreshes the active filtered list", async () => {
  function Editor() {
    const update = useUpdateOrderMutation();
    return (
      <>
        <OrderListPage />
        <button
          onClick={() => update.mutate({ id: 1, patchData: { status: 1 } })}
        >
          Save order
        </button>
      </>
    );
  }
  fetch
    .mockResolvedValueOnce(
      Response.json({ data: [{ id: 1, order_id: "Before" }] }),
    )
    .mockResolvedValueOnce(new Response(null, { status: 204 }))
    .mockResolvedValueOnce(
      Response.json({ data: [{ id: 1, order_id: "After" }] }),
    );
  setup(<Editor />, "/orders?status=0");
  await screen.findByText("Before");
  fireEvent.click(screen.getByText("Save order"));
  expect(await screen.findByText("After")).toBeVisible();
  expect(fetch.mock.calls[1][1]).toMatchObject({
    method: "PATCH",
    body: '{"status":1}',
  });
  expect(fetch.mock.calls[2][0].searchParams.get("status")).toBe("0");
});

test("master selections read repeated and comma-separated values and clear only owned parameters", async () => {
  function Filters() {
    const { filters, clearAll } = useFilters("master");
    return (
      <button onClick={clearAll}>{filters.brand.join(" ") || "None"}</button>
    );
  }
  const router = setup(<Filters />, "/masters/spares?brand=A,B&brand=C&tab=1");
  fireEvent.click(screen.getByText("A B C"));
  await waitFor(() => expect(router.state.location.search).toBe("?tab=1"));
  expect(screen.getByText("None")).toBeVisible();
});

test("scrolling fetches the next cursor and a failed page can retry without losing earlier rows", async () => {
  let intersect;
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback) {
        intersect = () => callback([{ isIntersecting: true }]);
      }
      observe() {}
      disconnect() {}
    },
  );
  fetch
    .mockResolvedValueOnce(
      Response.json({
        data: [{ id: 1, order_id: "First" }],
        hasMore: true,
        nextCursor: 25,
      }),
    )
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(
      Response.json({
        data: [{ id: 2, order_id: "Second" }],
        hasMore: false,
        nextCursor: 50,
      }),
    );
  setup(<OrderListPage />, "/orders");
  await screen.findByText("First");
  await act(async () => intersect());
  const retry = await screen.findByText("Retry");
  expect(screen.getByText("First")).toBeVisible();
  fireEvent.click(retry);
  expect(await screen.findByText("Second")).toBeVisible();
  expect(
    fetch.mock.calls.map(([url]) => url.searchParams.get("cursor")),
  ).toEqual(["0", "25", "25"]);
  expect(screen.queryByText("Load more")).toBeNull();
});
