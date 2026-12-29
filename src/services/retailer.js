import { createMutation, createList, createQuery } from "./query";

import { retailersListUrl } from "../config/config";

export const useUpdateRetailerListMutation = createMutation(
  "retailer",
  ({ id, status }) => ({
    url: "retailers",
    method: "PATCH",
    body: { id, status },
  }),
);

const extractReadableLabel = (url) => {
  if (!url) return "";
  const parts = url.split("/");
  const fileName = parts[parts.length - 1];
  const ext = fileName.split(".").pop();
  return `${fileName.slice(0, 10)}...${ext}`;
};

export const useGetRetailersListQuery = createList(
  "retailer",
  "getRetailersList",
  retailersListUrl,
  (response) => {
    const normalized = (response.data ?? []).map((item) => ({
      ...item,
      panUrlLabel: extractReadableLabel(item.pan_image_url),
      aadharUrlLabel: extractReadableLabel(item.aadhar_image_url),
    }));

    return normalized;
  },
);

export const useGetRetailerByIdQuery = createQuery(
  "retailer",
  "getRetailerById",
  (id) => `${retailersListUrl}${id}`,
  (response) => {
    const item = response.data;
    return item
      ? {
          ...item,
          panUrlLabel: extractReadableLabel(item.pan_image_url),
          aadharUrlLabel: extractReadableLabel(item.aadhar_image_url),
        }
      : null;
  },
);
