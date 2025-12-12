import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import classes from "./sparesVariantForm.module.css";
import { FormInput } from "../formInput/FormInput";
import { ImagePreviewAndUpload } from "../imagePreviewAndUpload/ImagePreviewAndUpload";
import { DynamicStringList } from "../dynamicStringList/DynamicStringList";
import { DynamicKeyValueList } from "../dynamicKeyValueList/DynamicKeyValueList";
import SmartImageUploader from "../../../../smartImageUploader/SmartImageUploader";

export const SparesVariantForm = ({
  initialValues,
  isEditMode,
  onSubmit,
  onDelete,
  isSubmitting,
  isDeleting,
}) => {
  const { register, handleSubmit, reset, watch, control, setValue } = useForm({
    defaultValues: initialValues,
  });

  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  const spareImageUrl = watch("spare_image");

  return (
    <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
      {/* -------------------- VARIANT BASIC INFO -------------------- */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Variant Information</h3>

        <div className={classes.grid}>
          <FormInput id="brand" label="Brand" type="text" register={register} />
          <FormInput id="model" label="Model" type="text" register={register} />
          <FormInput id="color" label="Color" type="text" register={register} />
          <FormInput
            id="part_name"
            label="Part Name"
            type="text"
            register={register}
          />
          <FormInput id="price" label="Price" type="text" register={register} />
          <FormInput
            id="original_price"
            label="Original Price"
            type="text"
            register={register}
          />
        </div>
      </div>

      {/* -------------------- SPARE IMAGE -------------------- */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Spare Image</h3>

        <ImagePreviewAndUpload
          id="spare_image"
          url={spareImageUrl}
          handleConfirm={setValue}
          uploadType="test"
          extraParams={{
            brand_name: initialValues.brand,
            model_name: initialValues.model,
            part_name: initialValues.part_name,
            color_name: initialValues.color,
            no: "1", // or some other variable
          }}
        />
        {/* <SmartImageUploader
          fieldName="spare_images"
          control={control}
          setValue={setValue}
          minSize={600}
          uploadType="default"
          extraParams={{
            brand_name: "Apple",
            model_name: "iPhone 14",
            part_name: "Display",
            color_name: "Black",
            no: "123",
          }}
        /> */}
      </div>

      {/* -------------------- STRING LISTS -------------------- */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>About This Item</h3>
        <DynamicStringList
          register={register}
          watch={watch}
          setValue={setValue}
          fieldName="about_this_item"
          control={control}
        />
      </div>

      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Product Details</h3>
        <DynamicStringList
          register={register}
          watch={watch}
          setValue={setValue}
          fieldName="product_details"
          control={control}
        />
      </div>

      {/* -------------------- KEY-VALUE LISTS -------------------- */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Specifications</h3>
        <DynamicKeyValueList
          register={register}
          watch={watch}
          setValue={setValue}
          fieldName="specifications"
          control={control}
        />
      </div>

      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>FAQs</h3>
        <DynamicKeyValueList
          register={register}
          watch={watch}
          setValue={setValue}
          fieldName="FAQs"
          control={control}
        />
      </div>

      {/* -------------------- ACTION BUTTONS -------------------- */}
      <div className={classes.actions}>
        {isEditMode && (
          <button
            type="button"
            className={classes.deleteBtn}
            onClick={onDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        )}

        <button
          className={classes.submitBtn}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? isEditMode
              ? "Updating..."
              : "Adding..."
            : isEditMode
            ? "Update Variant"
            : "Add Variant"}
        </button>
      </div>
    </form>
  );
};
