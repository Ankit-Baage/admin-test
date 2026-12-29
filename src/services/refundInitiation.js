import { createList, createQuery, createMutation } from "./query";

export const useGetRefundInitiationListQuery = createList(
  "refundInitiation",
  "getRefundInitiationList",
  "refund_payments",
  (response) => response.data ?? [],
);

export const useGetRefundInitiationByIdQuery = createQuery(
  "refundInitiation",
  "getRefundInitiationById",
  (refundId) => `refund_payments/${refundId}`,
  (responseData) => responseData.data,
);

export const usePatchRefundInitiationStatusMutation = createMutation(
  "refundInitiation",
  ({ id, status, remarks }) => ({
    url: `refund_payments/${id}`,
    method: "PATCH",
    body: {
      status,
      remarks,
    },
  }),
);
