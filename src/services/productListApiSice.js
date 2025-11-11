import { createEntityAdapter, createSelector } from "@reduxjs/toolkit";
import { apiSlice } from "./apiSlice";
import { buildQueryString } from "../utils/buildQueryString";

// --- Adapter ---
const productListAdapter = createEntityAdapter({
  selectId: (product) => product.id,
});

const initialState = productListAdapter.getInitialState();

// --- Slice / API ---
export const productListSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // ✅ GET product list
    getProductList: builder.query({
      query: ({ category, inventory_id, cursor = 0, pagination = 1, filters = {} }) =>
        buildQueryString(`${category}/inventory`, {
          inventory_id,
          cursor,
          pagination,
          ...filters,
        }),

      transformResponse: (responseData) =>
        // Always return adapter state
        productListAdapter.setAll(productListAdapter.getInitialState(), responseData?.data ?? []),

      serializeQueryArgs: ({ endpointName, queryArgs }) =>
        `${endpointName}-${queryArgs.inventory_id}`,

      merge: (currentCache, newItemsAdapterState) => {
        if (!newItemsAdapterState?.ids?.length) return;

        // Initialize cache if undefined
        if (!currentCache?.ids) {
          Object.assign(currentCache, productListAdapter.getInitialState());
        }

        const incomingEntities = newItemsAdapterState.entities ?? {};
        const incomingIds = newItemsAdapterState.ids ?? [];
        const incomingItems = incomingIds.map((id) => incomingEntities[id]).filter(Boolean);

        if (incomingItems.length) {
          productListAdapter.upsertMany(currentCache, incomingItems);
        }
      },

      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.inventory_id !== previousArg?.inventory_id;
      },

      providesTags: (result, error, arg) =>
        result
          ? [
              { type: "ProductList", id: arg.inventory_id },
              ...result.ids.map((id) => ({ type: "Product", id })),
            ]
          : [{ type: "ProductList", id: arg.inventory_id }],
    }),

    // ✅ GET product by ID
    getProductById: builder.query({
      query: ({ category, request_id }) =>
        `${category}/inventory/details?request_id=${request_id}`,

      transformResponse: (responseData) => responseData?.data ?? {},

      async onCacheEntryAdded({ category, request_id }, { cacheDataLoaded, updateCachedData, dispatch }) {
        try {
          const productData = await cacheDataLoaded;
          const safeProductData = JSON.parse(JSON.stringify(productData));

          // Update detail cache
          updateCachedData((draft) => Object.assign(draft, safeProductData));

          // Push into list cache safely
          if (safeProductData?.inventory_id) {
            dispatch(
              productListSlice.util.updateQueryData(
                "getProductList",
                { category, inventory_id: safeProductData.inventory_id },
                (draft) => {
                  if (!draft?.ids) Object.assign(draft, productListAdapter.getInitialState());
                  productListAdapter.upsertOne(draft, safeProductData);
                }
              )
            );
          }
        } catch (error) {
          console.error("Cache update failed:", error);
        }
      },

      providesTags: (result, error, { request_id }) => [
        { type: "Product", id: request_id },
        { type: "ProductList" },
      ],
    }),

    // ✅ PATCH update product (Hot Selling)
    updateProduct: builder.mutation({
      query: ({ category, data }) => ({
        url: `${category}/hot_selling`,
        method: "PATCH",
        body: data,
      }),

      async onQueryStarted({ category, data }, { dispatch, queryFulfilled }) {
        try {
          const { data: updatedProduct } = await queryFulfilled;

          if (updatedProduct?.id) {
            // Update product detail cache safely
            dispatch(
              productListSlice.util.updateQueryData(
                "getProductById",
                { category, request_id: updatedProduct.id },
                (draft) => Object.assign(draft, updatedProduct)
              )
            );

            // Update product list cache safely
            if (updatedProduct?.inventory_id) {
              dispatch(
                productListSlice.util.updateQueryData(
                  "getProductList",
                  { category, inventory_id: updatedProduct.inventory_id },
                  (draft) => {
                    if (!draft?.ids) Object.assign(draft, productListAdapter.getInitialState());
                    productListAdapter.upsertOne(draft, updatedProduct);
                  }
                )
              );
            }
          }
        } catch (error) {
          console.error("PATCH update failed:", error);
        }
      },

      invalidatesTags: (result) =>
        result
          ? [
              { type: "Product", id: result.id },
              { type: "ProductList", id: result.inventory_id },
            ]
          : [],
    }),
  }),
});

// --- Hooks ---
export const { useGetProductListQuery, useGetProductByIdQuery, useUpdateProductMutation } = productListSlice;

// --- Selectors ---
const productListFilter = (state) => state.productListFilter;

const selectProductListResult = createSelector(
  [productListFilter, (state) => state],
  (filter, state) =>
    productListSlice.endpoints.getProductList.select({
      category: filter.category,
      inventory_id: filter.inventory_id,
      cursor: filter.cursor,
      pagination: filter.pagination,
      filters: { status: filter.status, search: filter.search },
    })(state)
);

const selectProductListData = createSelector(
  [selectProductListResult],
  (productListResult) => productListResult?.data ?? productListAdapter.getInitialState()
);

// Entity adapter selectors
export const { selectAll: selectProductList, selectById: selectProductById, selectIds: selectProductIds } =
  productListAdapter.getSelectors((state) => selectProductListData(state));
