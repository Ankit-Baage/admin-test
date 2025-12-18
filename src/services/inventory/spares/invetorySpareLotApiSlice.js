import { createEntityAdapter, createSelector } from "@reduxjs/toolkit";
import { apiSlice } from "../../apiSlice";

/* ---------- Adapter ---------- */
const lotAdapter = createEntityAdapter({
  selectId: (lot) => lot.id,
});

/* ---------- Initial State Factory ---------- */
const createInitialState = () => lotAdapter.getInitialState();

/* ---------- API ---------- */
export const lotListSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getInventorySpareLotList: builder.query({
      query: ({ seller_id }) =>
        `inventory/spares/lots?seller_id=${seller_id}`,
      transformResponse: (response) =>
        lotAdapter.setAll(createInitialState(), response.data || []),
    }),
  }),
});

export const { useGetInventorySpareLotListQuery } = lotListSlice;

/* ---------- Selector factory ---------- */
export const makeSelectLotSelectors = (seller_id) => {
  const selectLotQueryResult =
    lotListSlice.endpoints.getInventorySpareLotList.select({ seller_id });

  const selectLotData = createSelector(
    selectLotQueryResult,
    (result) => result?.data ?? createInitialState()
  );

  return lotAdapter.getSelectors((state) => selectLotData(state));
};
