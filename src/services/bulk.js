import { createQuery, createMutation, createList } from "./query";

export const useGetBulkSpareImagesQuery = createQuery(
  "bulk",
  "getBulkSpareImages",
  (request_id) => `/bulk_deals/spares/${request_id}/images`,
  (response) => response.data,
);

export const useCreateBulkSpareImageMutation = createMutation(
  "bulk",
  ({ request_id, body }) => ({
    url: `/bulk_deals/spares/${request_id}/images`,
    method: "POST",
    body,
  }),
);

export const useUpdateBulkSpareImageMutation = createMutation(
  "bulk",
  ({ request_id, image_id, body }) => ({
    url: `/bulk_deals/spares/${request_id}/images/${image_id}`,
    method: "PATCH",
    body,
  }),
);

export const useDeleteBulkSpareImageMutation = createMutation(
  "bulk",
  ({ request_id, image_id }) => ({
    url: `/bulk_deals/spares/${request_id}/images/${image_id}`,
    method: "DELETE",
  }),
);

export const useGetBulkSpareLotQuery = createQuery(
  "bulk",
  "getBulkSpareLot",
  ({ seller_id }) => `/bulk_deals/spares/lots?seller_id=${seller_id}`,
  (response) => response?.data ?? [],
);

export const useGetBulkSpareLotListQuery = createList(
  "bulk",
  "getBulkSpareLotList",
  ({ request_id, ...params }) => ({
    url: `bulk_deals/spares/${request_id}/items`,
    params,
  }),
  (response) => response?.data ?? [],
);

export const useGetBulkSpareLotByIdQuery = createQuery(
  "bulk",
  "getBulkSpareLotById",
  ({ request_id, itemId }) =>
    `/bulk_deals/spares/${request_id}/items/${itemId}`,
);

export const useUpdateBulkSpareLotItemMutation = createMutation(
  "bulk",
  ({ request_id, itemId, data }) => ({
    url: `/bulk_deals/spares/${request_id}/items/${itemId}`,
    method: "PATCH",
    body: data,
  }),
);

export const useRejectBulkDealRequestMutation = createMutation(
  "bulk",
  ({ request_id, remarks }) => ({
    url: "/bulk_deals/spares",
    method: "PATCH",
    params: { request_id, status: 2, remarks },
  }),
);

export const useApproveBulkDealRequestMutation = createMutation(
  "bulk",
  ({ request_id }) => ({
    url: "/bulk_deals/spares",
    method: "PATCH",
    params: { request_id, status: 1 },
  }),
);

export const useUpdateBulkSparesPriorityMutation = createMutation(
  "bulk",
  ({ seller_id, lot_id }) => ({
    url: "bulk_deals/spares/priority",
    method: "PATCH",
    params: {
      seller_id,
      lot_id,
    },
  }),
);

export const useGetBulkSparesPriorityQuery = createQuery(
  "bulk",
  "getBulkSparesPriority",
  () => "bulk_deals/spares/priority",
  (response) => ({
    seller: response?.data?.seller ?? "",
    lotId: response?.data?.lot_id ?? "",
  }),
);

export const useGetBulkSpareListQuery = createList(
  "bulk",
  "getBulkSpareList",
  "bulk_deals/spares",
  (response) => response.data,
  "request_id",
);

export const useGetBulkSpareByIdQuery = createQuery(
  "bulk",
  "getBulkSpareById",
  (id) => `/bulk_deals/spares/${id}`,
);

export const useUpdateBulkSpareByIdMutation = createMutation(
  "bulk",
  ({ request_id, data }) => ({
    url: `/bulk_deals/spares/${request_id}`,
    method: "PATCH",
    body: data,
  }),
);

export const useUpdateHotSellingStatusMutation = createMutation(
  "bulk",
  ({ request_id }) => ({
    url: `/bulk_deals/spares/${request_id}/hot_selling`,
    method: "PATCH",
  }),
);

export const useGetBulkSpareSellerListQuery = createQuery(
  "bulk",
  "getBulkSpareSellerList",
  () => "bulk_deals/spares/sellers",
  (response) => {
    const sellers = response?.data ?? [];

    return [
      { id: "", label: "Select Seller" }, // default option
      ...sellers,
    ];
  },
);
