import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useCreateTermsAndConditionsMutation } from "../../../services/termsAndConditions/termsAndConditionsApiSlice";

import { FormInput } from "../../../component/shared/formElements/formInput/FormInput";
import { FormRichText } from "../../../component/shared/formElements/formRichText/FormRichtext";

import classes from "./createTermsAndConditionsPage.module.css";

export const CreateTermsAndConditionsPage = () => {
  const navigate = useNavigate();
  const [createTerms, { isLoading }] = useCreateTermsAndConditionsMutation();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: {
      title: "",
      main_category_id: "",
      category_id: "",
      sub_category_id: "",
      content: "",
    },
    mode: "onChange",
  });

  // Register ReactQuill validation
  useEffect(() => {
    register("content", {
      required: "Content is required",
      validate: (val) => {
        const text = new DOMParser().parseFromString(val || "", "text/html")
          .body.textContent.trim();
        return text.length > 0 || "Content is required";
      },
    });
  }, [register]);

  const onSubmit = async (data) => {
    try {
      const response = await createTerms(data).unwrap();

      toast.success(
        response?.message?.displayMessage ||
          "Terms & Conditions created successfully"
      );

      navigate("/terms-and-conditions");
    } catch (err) {
      toast.error("Failed to create Terms & Conditions");
    }
  };

  return (
    <div className={classes.wrapper}>
      <h2 className={classes.pageTitle}>Create Terms & Conditions</h2>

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
              label="Main Category"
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
          </div>
        </div>

        {/* -------------------- CONTENT -------------------- */}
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

        {/* -------------------- ACTIONS -------------------- */}
        <div className={classes.actions}>
          <button
            type="submit"
            className={classes.submitBtn}
            disabled={!isValid || isLoading}
          >
            {isLoading ? "Creating..." : "Create Terms & Conditions"}
          </button>
        </div>
      </form>
    </div>
  );
};