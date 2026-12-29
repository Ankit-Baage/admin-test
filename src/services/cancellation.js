import { createList, createQuery, createMutation } from "./query";

export const useGetCancellationsListQuery = createList(
  "cancellation",
  "getCancellationsList",
  "cancellations",
  (response) => response.data ?? [],
);

export const useGetCancellationByIdQuery = createQuery(
  "cancellation",
  "getCancellationById",
  (cancellationId) => `cancellations/${cancellationId}`,
  (responseData) => responseData.data,
);

export const usePatchCancellationStatusMutation = createMutation(
  "cancellation",
  ({ id, order_status, remarks }) => ({
    url: `cancellations/${id}`,
    method: "PATCH",
    body: {
      order_id: id,
      order_status,
      ...(remarks && { remarks }),
    },
  }),
);
