import { apiSlice } from "../apiSlice";
import { selectAllBlogs } from "./blogApiSlice";


export const blogMutationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    /* ---------------- UPDATE BLOG ---------------- */
    updateBlog: builder.mutation({
      query: ({ id, ...updatedFields }) => ({
        url: `blogs/${id}`,
        method: "PUT",
        body: updatedFields,
      }),

      // Optimistic update
      async onQueryStarted({ id, ...updatedFields }, { dispatch, queryFulfilled, getState }) {
        // Get current cached blogs
        const patchResult = dispatch(
          apiSlice.util.updateQueryData("getBlogList", selectAllBlogs(getState()), (draft) => {
            const blog = draft.entities[id];
            if (blog) {
              Object.assign(blog, updatedFields);
            }
          })
        );

        try {
          await queryFulfilled; // wait for backend
        } catch {
          patchResult.undo(); // rollback if fails
        }
      },
    }),

    /* ---------------- DELETE BLOG ---------------- */
    deleteBlog: builder.mutation({
      query: (id) => ({
        url: `blogs/${id}`,
        method: "DELETE",
      }),

      async onQueryStarted(id, { dispatch, queryFulfilled, getState }) {
        // Optimistically remove blog
        const patchResult = dispatch(
          apiSlice.util.updateQueryData("getBlogList", selectAllBlogs(getState()), (draft) => {
            delete draft.entities[id];
            draft.ids = draft.ids.filter((blogId) => blogId !== id);
          })
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),

    /* ---------------- ADD BLOG ---------------- */
    addBlog: builder.mutation({
      query: (newBlog) => ({
        url: `blogs`,
        method: "POST",
        body: newBlog,
      }),

      async onQueryStarted(newBlog, { dispatch, queryFulfilled, getState }) {
        // Optimistically add blog with temporary ID
        const tempId = `temp-${Date.now()}`;
        const patchResult = dispatch(
          apiSlice.util.updateQueryData("getBlogList", selectAllBlogs(getState()), (draft) => {
            draft.entities[tempId] = { id: tempId, ...newBlog };
            draft.ids.push(tempId);
          })
        );

        try {
          await queryFulfilled;
          // optionally: replace tempId with real ID if backend returns it
        } catch {
          patchResult.undo();
        }
      },
    }),

  }),
});

export const {
  useAddBlogMutation,
  useUpdateBlogMutation,
  useDeleteBlogMutation,
} = blogMutationApi;
