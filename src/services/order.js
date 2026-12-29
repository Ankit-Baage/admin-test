import { createList, createQuery, createMutation } from "./query";

export const useGetOrdersListQuery = createList(
  "order",
  "getOrdersList",
  "orders",
  (response) => {
    const normalized = (response.data ?? []).map((item) => ({
      ...item,
      urlLabel: item.url ? item.url.split("/").pop() : "",
    }));
    return normalized;
  },
);

export const useGetOrderByIdQuery = createQuery(
  "order",
  "getOrderById",
  (id) => `orders/${id}`,
  (response) => {
    const order = response.data;
    return order
      ? { ...order, urlLabel: order.url ? order.url.split("/").pop() : "" }
      : null;
  },
);

export const useDownloadInvoiceMutation = createMutation(
  null,
  ({ orderId, shipment_id }) => `orders/${orderId}/${shipment_id}/invoice`,
);

export const useUploadInvoiceMutation = createMutation(
  "order",
  ({ orderId, shipment_id, file }) => {
    const formData = new FormData();
    formData.append("file", file);
    return {
      url: `orders/${orderId}/${shipment_id}/invoice`,
      method: "POST",
      body: formData,
    };
  },
);

export const useUpdateOrderMutation = createMutation(
  "order",
  ({ id, patchData }) => ({
    url: `orders/${id}`,
    method: "PATCH",
    body: patchData,
  }),
);

export const useUpdateShipmentStatusMutation = createMutation(
  "order",
  ({ orderId, id, status }) => ({
    url: `orders/${orderId}`,
    method: "PATCH",
    body: { id, status },
  }),
);
