import { createList, createQuery, createMutation } from "./query";

export const useGetRefundListQuery = createList(
  "refund",
  "getRefundList",
  "refunds",
  (response) => response.data ?? [],
);

export const useGetRefundByIdQuery = createQuery(
  "refund",
  "getRefundById",
  (refundId) => `refunds/${refundId}`,
  (responseData) => responseData.data,
);

export const usePatchRefundStatusMutation = createMutation(
  "refund",
  ({ id, status, remarks }) => ({
    url: `refunds/${id}`,
    method: "PATCH",
    body: { shipment_id: id, status, remarks },
  }),
);
