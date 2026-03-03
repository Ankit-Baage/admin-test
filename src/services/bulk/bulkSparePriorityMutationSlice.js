import { apiSlice } from "../apiSlice";

export const bulkSparePriorityListSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    updateBulkSparePriority: builder.mutation({
      query: ({ category, seller_id, lot_id }) => ({
        url: `${category}/priority?seller_id=${seller_id}&lot_id=${lot_id}`,
        method: "PATCH",
      }),
    }),
  }),
  overrideExisting: false,
});

/* ✅ Correct Hook Name */
export const {
  useUpdateBulkSparePriorityMutation,
} = bulkSparePriorityListSlice;