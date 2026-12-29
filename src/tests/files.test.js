import Cookies from "js-cookie";
import { inventorySparesDownloadRequest, uploadBulkImage, uploadSpareImage } from "../services/files";

vi.mock("../config/config", async (importOriginal) => ({
  ...(await importOriginal()),
  baseUrl: "https://api.example.com/",
}));

beforeEach(() => vi.stubGlobal("fetch", vi.fn()));
afterEach(() => {
  Cookies.remove("token");
  vi.unstubAllGlobals();
});

test("uploads files to the configured API with encoded fields and a bearer token", async () => {
  Cookies.set("token", "example");
  const file = new File(["content"], "part.jpg");
  fetch.mockResolvedValue(Response.json({ fileUrl: "/part.jpg" }));
  await expect(uploadSpareImage(file, { brand_name: "A&B", no: 0 }))
    .resolves.toEqual({ fileUrl: "/part.jpg" });
  const [url, options] = fetch.mock.calls[0];
  expect(url).toBe("https://api.example.com/v1/mp/accounts/upload_spare_product_image?brand_name=A%26B&no=0");
  expect(options.headers).toEqual({ Authorization: "Bearer example" });
  expect(options.method).toBe("POST");
  expect(options.body.get("file").name).toBe("part.jpg");
});

test("preserves binary download data", async () => {
  const bytes = new Uint8Array([0, 255, 128]);
  fetch.mockResolvedValue(new Response(bytes));
  const data = await inventorySparesDownloadRequest({ category: "spares", requestId: "a&b" });
  expect(new Uint8Array(data)).toEqual(bytes);
  expect(fetch.mock.calls[0][0]).toMatch(/inventory\/spares\/download_file\?request_id=a%26b$/);
});

test("rejects HTTP errors before reading upload results", async () => {
  fetch.mockResolvedValue(new Response(null, { status: 403 }));
  await expect(uploadBulkImage(new File(["content"], "part.jpg"))).rejects.toThrow("403");
  expect(fetch.mock.calls[0][1].headers).toEqual({});
});
