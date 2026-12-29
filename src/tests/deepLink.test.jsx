import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import Cookies from "js-cookie";

afterEach(() => {
  vi.unstubAllGlobals();
  Cookies.remove("token");
  Cookies.remove("expirationTime");
  window.history.replaceState(null, "", "/");
});

test("opening a protected order URL loads its page and keeps the search filters", async () => {
  Cookies.set("token", "example");
  Cookies.set("expirationTime", String(Math.floor(Date.now() / 1000) + 3600));
  window.history.replaceState(null, "", "/orders?status=0&search=Battery");
  vi.stubGlobal("fetch", vi.fn(async (url) => {
    if (url.pathname.endsWith("/profile")) return Response.json({ data: { name: "Admin" } });
    if (url.pathname.endsWith("/orders") && url.searchParams.get("status") === "0" &&
        url.searchParams.get("search") === "Battery") {
      return Response.json({ data: [{ id: 42, order_id: "Order 42" }] });
    }
    throw new Error("Unexpected request");
  }));

  const { default: App } = await import("../App");
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(<QueryClientProvider client={client}><App /></QueryClientProvider>);
  expect(await screen.findByText("Order 42", {}, { timeout: 5000 })).toBeVisible();
  expect(screen.getByDisplayValue("Battery")).toBeVisible();
  expect(window.location.search).toBe("?status=0&search=Battery");
}, 10000);
