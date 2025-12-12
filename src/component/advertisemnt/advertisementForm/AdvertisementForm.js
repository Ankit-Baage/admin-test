import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

import { FormInput } from "../formInput/FormInput";
import { ImagePreviewAndUpload } from "../imagePreviewAndUpload/ImagePreviewAndUpload";

import { AdvertisementFormDropdown } from "../advertisementFormDropdown/AdvertisementFormDropdown";
import {
  moduleArray,
  pageArray,
} from "../../../pages/advertisement/advertisementFilter/AdvertisementFilterPage";

import classes from "./advertisementForm.module.css";
import { FormCheckboxChips } from "../formCheckBoxChip/FormCheckBoxChip";

export const AdvertisementForm = ({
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

  const smallScreenUrl = watch("url");
  const largeScreenUrl = watch("url_2");

  return (
    <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
      {/* -------------------- VARIANT BASIC INFO -------------------- */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Advertisement Information</h3>

        <div className={classes.grid}>
          <FormInput
            id="sequence"
            label="Sequence"
            type="text"
            register={register}
          />

          <FormInput
            id="navigate_to_page"
            label="Navigate To Page"
            type="text"
            register={register}
          />
          <FormInput id="tag" label="Tag" type="text" register={register} />
          <FormInput
            id="params"
            label="Params"
            type="text"
            register={register}
          />
          <FormInput
            id="alt"
            label="Alt Text"
            type="text"
            register={register}
          />
          <FormCheckboxChips
            id="media_type"
            label="Media Type"
            options={[
              { id: "image", label: "Image" },
              { id: "video", label: "Video" },
            ]}
            register={register}
            watch={watch}
            setValue={setValue}
          />
          <AdvertisementFormDropdown
            id="category"
            label="Select Module"
            options={moduleArray}
            register={register}
            watch={watch}
            setValue={setValue}
          />

          <AdvertisementFormDropdown
            id="page"
            label="Select Page"
            options={pageArray}
            register={register}
            watch={watch}
            setValue={setValue}
          />
        </div>
      </div>

      {/* -------------------- SPARE IMAGE -------------------- */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Small Screen Image</h3>

        <ImagePreviewAndUpload
          id="url"
          url={smallScreenUrl}
          handleConfirm={setValue}
        />
      </div>
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Large Screen Image</h3>

        <ImagePreviewAndUpload
          id="url_2"
          url={largeScreenUrl}
          handleConfirm={setValue}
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
            ? "Update Advertisement"
            : "Add Advertisement"}
        </button>
      </div>
    </form>
  );
};
