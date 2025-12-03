import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import classes from "./masterSparesVariantDetailPage.module.css";
import {
  useAddMasterSparesVariantMutation,
  useDeleteMasterSparesVariantMutation,
  useGetMasterSparesVariantByIdQuery,
  useUpdateMasterSparesVariantMutation,
} from "../../../../../services/master/masterSparesVariantApiSlice";
import { FormInput } from "../../../../../component/masters/spares/sparesVariant/formInput/FormInput";
import { ImagePreviewAndUpload } from "../../../../../component/masters/spares/sparesVariant/imagePreviewAndUpload/ImagePreviewAndUpload";
import { toast } from "react-toastify";

export const MasterSparesVariantDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const { data, isLoading, isError, error } =
    useGetMasterSparesVariantByIdQuery(id, { skip: !isEditMode });

  const [addVariant, { isLoading: isAdding }] =
    useAddMasterSparesVariantMutation();
  const [updateVariant, { isLoading: isUpdating }] =
    useUpdateMasterSparesVariantMutation();
  const [deleteVariant, { isLoading: isDeleting }] =
    useDeleteMasterSparesVariantMutation();

  const { register, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      brand: "",
      model: "",
      color: "",
      part_name: "",
      price: "",
      original_price: "",
      product_details: [],
      specifications: [],
      spare_image: "",
    },
  });

  // Prefill form only in edit mode
  useEffect(() => {
    if (data && isEditMode) {
      reset({ ...data });
    }
  }, [data, reset, isEditMode]);

  const onSubmit = async (formData) => {
    try {
      if (isEditMode) {
        const response = await updateVariant({ id, ...formData }).unwrap();
        toast.success(response?.message?.displayMessage || "Updated Successfully!");
      } else {
        const response = await addVariant(formData).unwrap();
        toast.success(response?.message?.displayMessage || "Added Successfully!");
        navigate(-1);
        console.log(formData)
      }
    } catch (err) {
      toast.error(
        err?.data?.message?.displayMessage ||
          `Failed to ${isEditMode ? "update" : "add"} variant`
      );
    }
  };

  const handleDelete = async () => {
    if (!isEditMode) return;
    if (!window.confirm("Are you sure you want to delete this variant?")) return;

    try {
      const response = await deleteVariant(id).unwrap();
      toast.success(
        response?.message?.displayMessage || "Deleted Successfully!"
      );
      navigate(-1);
    } catch (err) {
      toast.error(
        err?.data?.message?.displayMessage || "Failed to delete variant"
      );
    }
  };

  const spareImageUrl = watch("spare_image") || data?.spare_image || "";

  const handleImageConfirm = (fieldId, uploadedUrl) => {
    setValue(fieldId, uploadedUrl);
  };

  if (isEditMode && isLoading)
    return <div className={classes.loading}>Loading...</div>;

  if (isEditMode && isError)
    return (
      <div className={classes.error}>Failed to load: {error?.message}</div>
    );

  return (
    <div className={classes.wrapper}>
      <h2 className={classes.pageTitle}>
        {isEditMode ? "Edit Variant" : "Add Variant"}
      </h2>

      <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={classes.section}>
          <h3 className={classes.sectionTitle}>Variant Information</h3>
          <div className={classes.grid}>
            <FormInput id="brand" label="Brand" type="text" register={register} />
            <FormInput id="model" label="Model" type="text" register={register} />
            <FormInput id="color" label="Color" type="text" register={register} />
            <FormInput id="part_name" label="Part Name" type="text" register={register} />
            <FormInput id="price" label="Price" type="text" register={register} />
            <FormInput id="original_price" label="Original Price" type="text" register={register} />
          </div>
        </div>

        <div className={classes.section}>
          <h3 className={classes.sectionTitle}>Spare Image</h3>
          <div className={classes.documentsGrid}>
            <ImagePreviewAndUpload
              id="spare_image"
              url={spareImageUrl}
              label="Spare Image"
              handleConfirm={handleImageConfirm}
            />
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className={classes.actions}>

          {/* ADD MODE */}
          {!isEditMode && (
            <button className={classes.submitBtn} type="submit" disabled={isAdding}>
              {isAdding ? "Adding..." : "Add Variant"}
            </button>
          )}

          {/* EDIT MODE */}
          {isEditMode && (
            <>
              <button className={classes.submitBtn} type="submit" disabled={isUpdating}>
                {isUpdating ? "Updating..." : "Update Variant"}
              </button>
              <button
                type="button"
                className={classes.deleteBtn}
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete Variant"}
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
};
