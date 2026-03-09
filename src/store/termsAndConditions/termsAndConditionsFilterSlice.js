import { createSlice } from "@reduxjs/toolkit";

const termsAndConditionsFilterSlice = createSlice({
  name: "termsAndConditionsFilter",
  initialState: {
    category: null,
    subCategory: null,
  },
  reducers: {
    setTermsAndConditionsFilters: (state, action) => {
      state.category = action.payload.category;
      state.subCategory = action.payload.subCategory;
    },
    clearTermsAndConditionsFilters: (state) => {
      state.category = null;
      state.subCategory = null;
    },
  },
});

export const {
  setTermsAndConditionsFilters,
  clearTermsAndConditionsFilters,
} = termsAndConditionsFilterSlice.actions;

export const selectTermsAndConditionsState = (state) =>
  state.termsAndConditionsFilter;

export default termsAndConditionsFilterSlice.reducer;