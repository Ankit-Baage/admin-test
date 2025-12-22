import { createEntityAdapter, createSelector } from "@reduxjs/toolkit";
import { apiSlice } from "../apiSlice";

const blogListAdapter = createEntityAdapter({
  selectId: (blog) => blog.id,
});

const initialState = blogListAdapter.getInitialState();

export const blogListSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBlogList: builder.query({
      query: (filters) => {
        const params = [];
        if (filters.status) params.push(`status=${filters.status}`);
        if (filters.search)
          params.push(`search=${encodeURIComponent(filters.search)}`);
        return params.length ? `blogs?${params.join("&")}` : "blogs";
      },
      transformResponse: (response) => {
        const normalized = (response.data ?? []).map((item) => ({
          ...item,
          modifiedTitle: item.title?.toUpperCase() ?? "",
          modifiedStatus: item.status?.toUpperCase() ?? "",
        }));
        return blogListAdapter.setAll(initialState, normalized);
      },
      providesTags: (result) => [
        { type: "Blog", id: "LIST" },
        ...(result?.ids ?? []).map((id) => ({ type: "Blog", id })),
      ],
    }),
    getBlogById: builder.query({
      query: (id) => `blogs/${id}`,
      transformResponse: (response) => {
        const blog = response.data;
        return blog
          ? {
              ...blog,
              modifiedTitle: blog.title.toUpperCase(),
              modifiedStatus: blog.status.toUpperCase(),
            }
          : null;
      },
      providesTags: (result, error, id) => [{ type: "Blog", id }],
    }),
  }),
});

export const { useGetBlogListQuery, useGetBlogByIdQuery } = blogListSlice;

// -------------------- Selectors -------------------- //

const blogFilterSelector = (state) => state.blogFilter;

const selectBlogListQueryResult = createSelector(
  [blogFilterSelector, (state) => state],
  (filters, state) => blogListSlice.endpoints.getBlogList.select(filters)(state)
);

const selectBlogListData = createSelector(
  [selectBlogListQueryResult],
  (queryResult) => queryResult?.data ?? initialState
);

export const {
  selectAll: selectAllBlogs,
  selectById: selectBlogById,
  selectIds: selectBlogIds,
} = blogListAdapter.getSelectors((state) => selectBlogListData(state));
