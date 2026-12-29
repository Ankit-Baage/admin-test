import { useNavigate, useParams } from "react-router";

import {
  useGetBlogByIdQuery,
  useDeleteBlogMutation,
  useUpdateBlogMutation,
} from "../../services/blog";

import { BlogDetailForm } from "../../components/blogs/BlogDetailForm";
import classes from "./blogDetailPage.module.css";

import { CategoryPageSkeleton } from "../../components/CategoryPageSkeleton";
import { toast } from "react-toastify";
import { ddMMyyyyToSeconds } from "../../utils/dateFormatter";

export const BlogDetailPage = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();

  const {
    data: blogDetail,
    isLoading,
    isError,
    isSuccess,
  } = useGetBlogByIdQuery(blogId);

  const { mutateAsync: updateBlog, isPending: isUpdating } =
    useUpdateBlogMutation();
  const { mutateAsync: deleteBlog, isPending: isDeleting } =
    useDeleteBlogMutation();

  const handleUpdate = async (values) => {
    try {
      const payload = {
        ...values,
        id: blogId,
        publishing_date: values.publishing_date
          ? ddMMyyyyToSeconds(values.publishing_date)
          : null,
      };

      const response = await updateBlog(payload);

      toast.success(
        response?.message?.displayMessage || "Blog Updated Successfully",
      );
      navigate("/blogs");
    } catch (err) {
      toast.error(
        err?.data?.message?.displayMessage ||
          err?.error ||
          "Failed to update blog",
      );
    }
  };

  const handleDelete = async () => {
    try {
      const response = await deleteBlog(blogId);
      toast.success(
        response?.message?.displayMessage || "Blog Deleted Successfully",
      );
      navigate("/blogs"); // redirect to blog list after delete
    } catch (err) {
      console.error("Delete failed", err);
      toast.error(
        err?.data?.message?.displayMessage ||
          err?.error ||
          "Failed to delete blog",
      );
    }
  };

  const handlePreview = () => navigate(`/blogs/${blogId}/preview`);

  return isSuccess ? (
    <div className={classes.wrapper}>
      <div className={classes.pageHeader}>
        <h2 className={classes.pageTitle}>{`Edit Blog ID:  ${blogId}`}</h2>
        <button
          className={classes.previewBtn}
          type="button"
          onClick={handlePreview}
        >
          Preview
        </button>
      </div>
      <BlogDetailForm
        initialValues={blogDetail}
        onSubmit={handleUpdate}
        onDelete={handleDelete}
        isSubmitting={isUpdating}
        isDeleting={isDeleting}
      />
    </div>
  ) : (
    <CategoryPageSkeleton />
  );
};
