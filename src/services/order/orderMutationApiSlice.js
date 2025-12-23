// services/orderMutationApiSlice.js

import { apiSlice } from "../apiSlice";
import { ordersListSlice } from "./orderApiSlice";


export const orderMutationApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // ✅ Patch/update an order
    updateOrder: builder.mutation({
      query: ({ id, patchData }) => ({
        url: `orders/${id}`,
        method: "PATCH",
        body: patchData,
      }),

      // Optimistic update
      async onQueryStarted({ id, patchData }, { dispatch, queryFulfilled }) {
        // 1. Update local cache optimistically
        const patchResult = dispatch(
          ordersListSlice.endpoints.getOrdersList.updateQueryData(
            { status: null, search: null }, // Assuming no filter for simplicity, could pass actual filters
            (draft) => {
              const order = draft.entities[id];
              if (order) {
                Object.assign(order, patchData);
              }
            }
          )
        );

        try {
          // 2. Wait for server confirmation
          await queryFulfilled;
        } catch (err) {
          // 3. Rollback on error
          patchResult.undo();
        }
      },

      invalidatesTags: (result, error, { id }) => [{ type: "Orders", id }],
    }),
  }),
});

export const { useUpdateOrderMutation } = orderMutationApiSlice;
