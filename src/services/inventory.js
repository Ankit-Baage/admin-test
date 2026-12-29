import { createList, createQuery, createMutation } from "./query";

export const useGetInventorySparesListQuery = createList(
  "inventory",
  "getInventorySparesList",
  "inventory/spares",
  (response) => response.data,
  "request_id",
);

export const useGetInventorySpareLotListQuery = createList(
  "inventory",
  "getInventorySpareLotList",
  ({ inventory_id, filters }) => ({
    url: `inventory/spares/${inventory_id}`,
    params: filters,
  }),
  (response) => response.data ?? [],
);

export const useGetInventorySpareLotByIdQuery = createQuery(
  "inventory",
  "getInventorySpareLotById",
  ({ inventory_id, request_id }) =>
    `/inventory/spares/${inventory_id}/${request_id}`,
  (response) => {
    const data = response?.data;
    if (!data) return null;

    const highlights = Object.keys(data)
      .filter((key) => key.startsWith("description_") && data[key])
      .sort((a, b) => {
        const aNum = Number(a.split("_")[1]);
        const bNum = Number(b.split("_")[1]);
        return aNum - bNum;
      })
      .map((key) => data[key]);

    return {
      ...data,
      highlights,
    };
  },
);

export const useUpdateInventorySpareLotMutation = createMutation(
  "inventory",
  ({ data }) => ({
    url: `/inventory/spares/hot_selling`,
    method: "PATCH",
    body: data,
  }),
);

export const useRejectRequestMutation = createMutation(
  "inventory",
  ({ request_id, remarks }) => ({
    url: "/inventory/spares",
    method: "PATCH",
    params: { request_id, status: 2, remarks },
  }),
);

export const useApproveRequestMutation = createMutation(
  "inventory",
  ({ request_id }) => ({
    url: "/inventory/spares",
    method: "PATCH",
    params: { request_id, status: 1 },
  }),
);

export const useUpdatePriorityMutation = createMutation(
  "inventory",
  ({ seller_id, lot_id }) => ({
    url: "inventory/spares/priority",
    method: "PATCH",
    params: {
      seller_id,
      lot_id,
    },
  }),
);

export const useGetInventorySparesPriorityQuery = createQuery(
  "inventory",
  "getInventorySparesPriority",
  () => "inventory/spares/priority",
  (response) => {
    return {
      seller: response?.data?.seller ?? "",
      lotId: response?.data?.lot_id ?? "",
    };
  },
);

export const useGetInventorySpareSellerListQuery = createQuery(
  "inventory",
  "getInventorySpareSellerList",
  () => "inventory/spares/sellers",
  (response) => {
    const sellers = response.data || [];

    return [
      { id: "", label: "Select Seller" }, // 👈 default option
      ...sellers,
    ];
  },
);

export const useGetInventorySpareLotQuery = createQuery(
  "inventory",
  "getInventorySpareLot",
  ({ seller_id }) => `inventory/spares/lots?seller_id=${seller_id}`,
  (response) => response?.data ?? [],
);
