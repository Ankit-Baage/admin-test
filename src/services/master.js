import { createList, createQuery, createMutation } from "./query";

import { filterUrl } from "../config/config";

export const useGetMasterSpareListQuery = createList(
  "master",
  "getMasterSpareList",
  "masters/spares",
  (responseData) => {
    const data = responseData?.data ?? [];
    const loadedMastersList = data.map((item) => ({
      ...item,
      modifiedModel: item.model?.toUpperCase() ?? null,
      modifiedBrand: item.brand?.toUpperCase() ?? null,
      modifiedColor: item.color?.toUpperCase() ?? null,
      modifiedPartName: item.spare?.toUpperCase() ?? null,
    }));

    return loadedMastersList;
  },
);

const LABEL_MAP = {
  brand: "Brand",
  spare: "Spares",
  sort: "Sort",
  price: "Price Range",
};

export const useGetMasterSpareFiltersQuery = createQuery(
  "master",
  "getMasterSpareFilters",
  ({ category }) => filterUrl(category),
  (responseData) => {
    // Map labels and filter out unwanted filters
    return responseData.data
      .map((f) => ({ ...f, label: LABEL_MAP[f.filter] ?? f.filter }))
      .filter((f) => f.filter !== "sort" && f.filter !== "price");
  },
);

export const useGetMasterSparesVariantsQuery = createList(
  "master",
  "getMasterSparesVariants",
  "masters/spares/variants",
  (responseData) => {
    const variants = responseData?.data?.variants ?? [];
    return variants.map((item) => ({
      ...item,
      modifiedColor: item.color ? item.color.toUpperCase() : null,
      modifiedPartName: item.part_name ? item.part_name.toUpperCase() : null,
    }));
  },
);

export const useGetMasterSparesVariantByIdQuery = createQuery(
  "master",
  "getMasterSparesVariantById",
  (id) => `masters/spares/variants/${id}`,
  (responseData) => {
    const item = responseData?.data ?? {};
    return {
      ...item,
      modifiedColor: item.color ? item.color.toUpperCase() : null,
      modifiedPartName: item.part_name ? item.part_name.toUpperCase() : null,
    };
  },
);

export const useAddMasterSparesVariantMutation = createMutation(
  "master",
  (payload) => ({
    url: `masters/spares`,
    method: "POST",
    body: payload,
  }),
);

export const useUpdateMasterSparesVariantMutation = createMutation(
  "master",
  (body) => ({
    url: `masters/spares`,
    method: "PUT",
    body,
  }),
);

export const useDeleteMasterSparesVariantMutation = createMutation(
  "master",
  (id) => ({
    url: `masters/spares?id=${id}`,
    method: "DELETE",
  }),
);
