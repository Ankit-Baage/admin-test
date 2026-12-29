import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import { useImageUpload, useInventoryRescan, useSpreadsheetDownload } from "../services/fileMutations";

function setup(hook) {
  const client = new QueryClient();
  const { result } = renderHook(hook, {
    wrapper: ({ children }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });
  return { client, result };
}

beforeEach(() => vi.stubGlobal("fetch", vi.fn()));
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test("a missing image URL fails the upload and a retry returns the stored URL", async () => {
  const { result } = setup(() => useImageUpload("bulk"));
  const file = new File(["image"], "part.jpg");
  fetch.mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(Response.json({ data: { fileUrl: "/part.jpg" } }));
  await act(async () => {
    await expect(result.current.mutateAsync({ file })).rejects.toThrow("no image URL");
    await expect(result.current.mutateAsync({ file })).resolves.toBe("/part.jpg");
  });
});

test("rescan invalidates all filter combinations for the selected inventory only", async () => {
  const { client, result } = setup(useInventoryRescan);
  const key = (inventory_id, status) => [
    "inventory", "getInventorySpareLotList", { inventory_id, filters: { status } },
  ];
  for (const id of ["a", "b"]) {
    for (const status of ["0", "1"]) client.setQueryData(key(id, status), []);
  }
  fetch.mockResolvedValue(new Response(null, { status: 204 }));
  await act(async () => result.current.mutateAsync("a"));
  expect(client.getQueryState(key("a", "0")).isInvalidated).toBe(true);
  expect(client.getQueryState(key("a", "1")).isInvalidated).toBe(true);
  expect(client.getQueryState(key("b", "0")).isInvalidated).toBe(false);
});

test("download uses the request ID for the filename and releases the temporary URL", async () => {
  vi.useFakeTimers();
  const createObjectURL = vi.fn(() => "blob:sheet");
  const revokeObjectURL = vi.fn();
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL = createObjectURL;
    static revokeObjectURL = revokeObjectURL;
  });
  const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  const { result } = setup(() => useSpreadsheetDownload("inventory"));
  fetch.mockResolvedValue(new Response(new Uint8Array([1, 2])));
  await act(async () => result.current.mutateAsync("123"));
  expect(click.mock.instances[0].download).toBe("mobiGarage_123.xlsx");
  expect(document.querySelector("a[download]")).toBeNull();
  vi.advanceTimersByTime(1000);
  expect(revokeObjectURL).toHaveBeenCalledWith("blob:sheet");
});
