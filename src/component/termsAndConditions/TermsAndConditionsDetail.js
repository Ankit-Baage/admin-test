import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

import classes from "./termsAndConditionsDetail.module.css";
import { FormInput } from "../shared/formElements/formInput/FormInput";
import { FormCheckboxChips } from "../shared/formElements/formCheckBoxChip/FormCheckBoxChip";
import { FormRichText } from "../shared/formElements/formRichText/FormRichtext";

export const TermsAndConditionsDetail = ({
  initialValues,
  onSubmit,
  onDelete,
  isSubmitting,
  isDeleting,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isValid, errors },
  } = useForm({
    defaultValues: initialValues,
    mode: "onChange",
  });

  // Register ReactQuill manually for required validation
  useEffect(() => {
    reset(initialValues);
    register("content", {
      required: "Content is required",
      validate: (val) => {
        const text = new DOMParser().parseFromString(val || "", "text/html")
          .body.textContent.trim();
        return text.length > 0 || "Content is required";
      },
    });
  }, [initialValues, reset, register]);


  return (
    <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
      {/* -------------------- BASIC INFO -------------------- */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Terms & Conditions</h3>

        <div className={classes.grid}>
          <FormInput
            id="title"
            label="Title"
            register={register}
            validation={{ required: "Title is required" }}
            error={errors.title?.message}
            required
          />
          <FormInput
            id="main_category_id"
            label="Mian Category"
            register={register}
            validation={{ required: "Main Category is required" }}
            error={errors.main_category_id?.message}
            required
          />
         
          <FormInput
            id="category_id"
            label="Category"
            register={register}
            validation={{ required: "Category is required" }}
            error={errors.category_id?.message}
            required
          />
          <FormInput
            id="sub_category_id"
            label="Sub Category"
            register={register}
            validation={{ required: "Sub Category is required" }}
            error={errors.sub_category_id?.message}
            required
          />
          {/* <FormCheckboxChips
            id="status"
            label="Status"
            options={[
              { id: "Published", label: "Published" },
              { id: "Draft", label: "Draft" },
            ]}
            watch={watch}
            setValue={setValue}
            register={register}
            validation={{ required: "Status is required" }}
            error={errors.status?.message}
            required
          />
          <FormCheckboxChips
            id="is_featured"
            label="Blog Type"
            options={[
              { id: 0, label: "Normal" },
              { id: 1, label: "Featured" },
            ]}
            watch={watch}
            setValue={setValue}
            register={register}
            validation={{ required: "Status is required" }}
            error={errors.status?.message}
            required
          /> */}
        </div>
        
      </div>

      {/* -------------------- DESCRIPTION -------------------- */}
      <div className={classes.section}>
        <FormRichText
          id="content"
          label="Content"
          value={watch("content")}
          onChange={(val) =>
            setValue("content", val, { shouldValidate: true })
          }
          required
          error={errors.content?.message}
        />
      </div>

     
      <div className={classes.actions}>
        <button
          type="button"
          className={classes.deleteBtn}
          onClick={onDelete}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </button>

        <button
          type="submit"
          className={classes.submitBtn}
          disabled={!isValid || isSubmitting}
        >
          {isSubmitting ? "Updating..." : "Update Blog"}
        </button>
      </div>
    </form>
  );
};

