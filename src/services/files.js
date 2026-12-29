import Cookies from "js-cookie";
import {
  baseUrl,
  version,
  mode,
  role,
  inventory,
  bulk_deals,
  uploadImageUrl,
} from "../config/config";

const api = baseUrl + version + mode;

async function request(url, options) {
  const token = Cookies.get("token");
  const response = await fetch(url, {
    ...options,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!response.ok)
    throw new Error(`File request failed (HTTP ${response.status})`);
  return response;
}

async function upload(url, file) {
  if (!file) throw new Error("No file provided");
  const body = new FormData();
  body.append("file", file);
  const response = await request(url, { method: "POST", body });
  return response.json();
}

export const uploadImageRequest = (file) => upload(uploadImageUrl, file);

export const uploadBulkImage = (file) =>
  upload(
    api + "accounts/upload_spare_bulk_deal_image?file_name=hmmm.zip",
    file,
  );

export function uploadSpareImage(file, params) {
  const query = new URLSearchParams();
  for (const key of [
    "brand_name",
    "model_name",
    "part_name",
    "color_name",
    "no",
  ]) {
    if (params?.[key] != null) query.set(key, params[key]);
  }
  return upload(api + "accounts/upload_spare_product_image?" + query, file);
}

function fileRequest(section, action) {
  return async ({ category, requestId }) => {
    const query = new URLSearchParams({ request_id: requestId });
    const response = await request(
      `${api}${role}${section}${category}/${action}?${query}`,
    );
    return response.arrayBuffer();
  };
}

export const bulkDealDownloadRequest = fileRequest(bulk_deals, "download_file");
export const inventorySparesDownloadRequest = fileRequest(
  inventory,
  "download_file",
);
export const inventorySparesDownloadFailedRequest = fileRequest(
  inventory,
  "download_failed_images",
);
export const inventorySparesRescanRequest = fileRequest(inventory, "rescan");
