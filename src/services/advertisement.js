import { createList, createQuery, createMutation } from "./query";

const extractReadableLabel = (url) => {
  if (!url) return "";
  const urlParts = url.split("/");
  const fileNameWithExt = urlParts.pop();
  const shortFileName = fileNameWithExt.slice(0, 5);
  const fileExtension = fileNameWithExt.split(".").pop();
  return `...${shortFileName}.${fileExtension}`;
};

const categoryLabels = {
  spares: "SPARES",
  vrp: "VRP",
  prexo: "PREXO",
  open_box: "OPEN BOX",
  new_phones: "NEW PHONE",
  home: "HOME",
};

export const useGetAdvertisementListQuery = createList(
  "advertisement",
  "getAdvertisementList",
  "advertisement",
  (responseData) => {
    const loadedAdvertisementList = responseData.data.map((item) => ({
      ...item,
      categoryLabel: categoryLabels[item.category] || "UNKNOWN",
      urlLabel: extractReadableLabel(item.url),
      urlLabel_2: extractReadableLabel(item.url_2),
    }));

    return loadedAdvertisementList;
  },
);

export const useGetAdvertisementByIdQuery = createQuery(
  "advertisement",
  "getAdvertisementById",
  (id) => `advertisement/${id}`,
  (responseData) => {
    const item = responseData.data;

    return {
      ...item,
      categoryLabel: categoryLabels[item.category] || "UNKNOWN",
      urlLabel: extractReadableLabel(item.url),
      urlLabel_2: extractReadableLabel(item.url_2),
    };
  },
);

export const useUpdateAdvertisementMutation = createMutation(
  "advertisement",
  ({ id, ...data }) => ({
    url: `advertisement/${id}`,
    method: "PUT",
    body: { id, ...data },
  }),
);

export const useDeleteAdvertisementMutation = createMutation(
  "advertisement",
  (id) => ({
    url: `advertisement/${id}`,
    method: "DELETE",
  }),
);

export const useAddAdvertisementMutation = createMutation(
  "advertisement",
  (data) => ({
    url: "advertisement",
    method: "POST",
    body: data,
  }),
);
