import { createList, createQuery, createMutation } from "./query";

import { dateFormatter } from "../utils/dateFormatter";

export const useGetBlogListQuery = createList(
  "blog",
  "getBlogList",
  "blogs",
  (response) => {
    const normalized = (response?.data ?? []).map((item) => ({
      ...item,

      modifiedTitle: item.title?.toUpperCase() ?? "",
      modifiedStatus: item.status?.toUpperCase() ?? "",

      publishing_date:
        item.publishing_date !== null && item.publishing_date !== undefined
          ? dateFormatter(item.publishing_date)
          : "N/A",
    }));

    return normalized;
  },
);

export const useGetBlogByIdQuery = createQuery(
  "blog",
  "getBlogById",
  (id) => `blogs/${id}`,
  (response) => {
    const blog = response?.data;

    if (!blog) return null;

    return {
      ...blog,
      publishing_date:
        blog.publishing_date !== null && blog.publishing_date !== undefined
          ? dateFormatter(blog.publishing_date)
          : "N/A",
    };
  },
);

export const useUpdateBlogMutation = createMutation(
  "blog",
  ({ id, ...updatedFields }) => ({
    url: `blogs/${id}`,
    method: "PUT",
    body: {
      id, // ✅ put id back
      ...updatedFields,
    },
  }),
);

export const useDeleteBlogMutation = createMutation("blog", (id) => ({
  url: `blogs/${id}`,
  method: "DELETE",
}));

export const useAddBlogMutation = createMutation("blog", (newBlog) => ({
  url: `blogs`,
  method: "POST",
  body: newBlog,
}));
