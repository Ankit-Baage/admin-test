import { createEntityAdapter, createSelector } from "@reduxjs/toolkit";
import { apiSlice } from "../apiSlice";

/* =====================
   CONSTANTS
===================== */
const DEFAULT_PAGE_SIZE = 10;

/* =====================
   ENTITY ADAPTER
===================== */
const bulkSpareLotListAdapter = createEntityAdapter({
  selectId: (lot) => lot.id,
});

const initialState = bulkSpareLotListAdapter.getInitialState({
  nextCursor: null,
  hasMore: false,
  totalCount: 0,
});

/* =====================
   HELPERS
===================== */
const buildQueryString = (base, params) => {
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      queryParams.append(key, value);
    }
  });

  return `${base}?${queryParams.toString()}`;
};

/* =====================
   API SLICE
===================== */
export const bulkSpareLotListApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBulkSpareLotList: builder.query({
      query: ({
        category,
        seller_id,
        cursor = 0,
      }) =>
        buildQueryString(`${category}/lots`, {
          seller_id,
          cursor,
          pagination: DEFAULT_PAGE_SIZE,
        }),

      transformResponse: (response) => {
        const items = Array.isArray(response?.data)
          ? response.data
          : [];

        const normalized = bulkSpareLotListAdapter.setAll(
          { ...initialState },
          items
        );

        return {
          ...normalized,
          nextCursor: response?.nextCursor ?? null,
          hasMore: Boolean(response?.hasMore),
          totalCount: response?.totalCount ?? items.length,
        };
      },

      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        const { category, seller_id } = queryArgs;
        return `${endpointName}(${category}-${seller_id})`;
      },

      merge: (currentCache, incoming) => {
        if (!incoming?.ids?.length) {
          currentCache.nextCursor =
            incoming?.nextCursor ?? null;
          currentCache.hasMore =
            Boolean(incoming?.hasMore);
          return;
        }

        const incomingItems = incoming.ids
          .map((id) => incoming.entities[id])
          .filter(Boolean);

        bulkSpareLotListAdapter.upsertMany(
          currentCache,
          incomingItems
        );

        currentCache.nextCursor = incoming.nextCursor;
        currentCache.hasMore = Boolean(incoming.hasMore);
        currentCache.totalCount = currentCache.ids.length;
      },

      forceRefetch({ currentArg, previousArg }) {
        return (
          previousArg?.seller_id !== currentArg?.seller_id ||
          previousArg?.category !== currentArg?.category
        );
      },

      providesTags: (result, error, arg) =>
        result
          ? [
              {
                type: "BulkSpareLotList",
                id: `${arg.category}-${arg.seller_id}`,
              },
              ...result.ids.map((id) => ({
                type: "BulkSpareLot",
                id,
              })),
            ]
          : [
              {
                type: "BulkSpareLotList",
                id: `${arg.category}-${arg.seller_id}`,
              },
            ],
    }),
  }),
  overrideExisting: false,
});

/* =====================
   HOOK
===================== */
export const {
  useGetBulkSpareLotListQuery,
} = bulkSpareLotListApi;

/* =====================
   SELECTOR FACTORIES
===================== */

/* ---- query result ---- */
export const makeSelectBulkSpareLotQueryResult = (
  category,
  seller_id
) =>
  createSelector(
    [(state) => state],
    (state) =>
      bulkSpareLotListApi.endpoints.getBulkSpareLotList.select({
        category,
        seller_id,
        cursor: 0,
      })(state)
  );

/* ---- normalized data ---- */
export const makeSelectBulkSpareLotData = (
  category,
  seller_id
) =>
  createSelector(
    [makeSelectBulkSpareLotQueryResult(category, seller_id)],
    (result) => result?.data ?? initialState
  );

/* ---- adapter selectors ---- */
export const makeBulkSpareLotSelectors = (
  category,
  seller_id
) =>
  bulkSpareLotListAdapter.getSelectors((state) =>
    makeSelectBulkSpareLotData(category, seller_id)(state)
  );

/* ---- pagination ---- */
export const makeSelectBulkSpareLotPagination = (
  category,
  seller_id
) =>
  createSelector(
    [makeSelectBulkSpareLotData(category, seller_id)],
    (data) => ({
      nextCursor: data.nextCursor,
      hasMore: data.hasMore,
      totalCount: data.ids.length,
    })
  );

/* ---- status ---- */
export const makeSelectBulkSpareLotStatus = (
  category,
  seller_id
) =>
  createSelector(
    [makeSelectBulkSpareLotQueryResult(category, seller_id)],
    (result) => ({
      isLoading: result?.isLoading ?? false,
      isFetching: result?.isFetching ?? false,
      isSuccess: result?.isSuccess ?? false,
      isError: result?.isError ?? false,
      error: result?.error ?? null,
    })
  );