import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

import { FormInput } from "./formInput/FormInput";
import SmartImageUploader from "../../../../smartImageUploader/SmartImageUploader";

import classes from "./lotDetailForm.module.css";
import { DynamicStringList } from "./dynamicStringList/DynamicStringList";
import { DynamicKeyValueList } from "./dynamicKeyValueList/DynamicKeyValueList";

export const LotDetailForm = ({
  initialValues,
  onSubmit,
  onApprove,
  isSubmitting,
}) => {
  /* =====================
     NORMALIZE API → FORM
  ===================== */
  const normalizedInitialValues = useMemo(() => {
    return {
      ...initialValues,
      images: Array.isArray(initialValues?.images)
        ? initialValues.images.map((img) => img.image_url)
        : [],
    };
  }, [initialValues]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { isValid },
  } = useForm({
    defaultValues: normalizedInitialValues,
    mode: "onChange",
  });

  useEffect(() => {
    reset(normalizedInitialValues);
  }, [normalizedInitialValues, reset]);

  console.log(initialValues);

  /* =====================
     SUBMIT → API SHAPE
  ===================== */
  const handleFormSubmit = (data) => {
    const payload = {
      ...data,
      images: Array.isArray(data.images)
        ? data.images.map((url) => ({
            image_url: url,
          }))
        : [],
    };

    onSubmit(payload);
  };

  return (
    <form className={classes.form} onSubmit={handleSubmit(handleFormSubmit)}>
      {/* =====================
          SELLER INFO
      ===================== */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Product Identities</h3>
        <div className={classes.grid}>
          <FormInput
            id="request_id"
            label="Request ID"
            register={register}
            disabled
            validation={{ required: true }}
          />
          <FormInput
            id="id"
            label="Product ID"
            register={register}
            disabled
            validation={{ required: true }}
          />
        </div>
        <div className={classes.grid}>
          <FormInput
            id="seller_id"
            label="Seller ID"
            register={register}
            disabled
            validation={{ required: true }}
          />
          <FormInput
            id="color"
            label="Color"
            register={register}
            disabled
            validation={{ required: true }}
          />
        </div>
      </div>

      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Product Information</h3>
        <div className={classes.grid}>
          <FormInput
            id="part_name"
            label="Part Name"
            register={register}
            disabled
            validation={{ required: true }}
          />
          <FormInput
            id="brand"
            label="Brand"
            register={register}
            disabled
            validation={{ required: true }}
          />
        </div>
        <div className={classes.grid}>
          <FormInput
            id="model"
            label="Model"
            register={register}
            disabled
            validation={{ required: true }}
          />

          <FormInput
            id="part"
            label="Part"
            register={register}
            disabled
            validation={{ required: true }}
          />
        </div>
      </div>

      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Product Pricing</h3>
        <div className={classes.grid}>
          <FormInput
            id="original_price"
            label="Original Price"
            register={register}
            disabled
            validation={{ required: true }}
          />
          <FormInput
            id="discounted_price"
            label="Discounted Price"
            register={register}
            disabled
            validation={{ required: true }}
          />
        </div>
        <div className={classes.grid}>
          <FormInput
            id="discount_percentage"
            label="Discount Percentage"
            register={register}
            disabled
            validation={{ required: true }}
          />

          <FormInput
            id="quantity"
            label="Quantity"
            register={register}
            disabled
            validation={{ required: true }}
          />
        </div>
      </div>

      {/* =====================
          IMAGES
      ===================== */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Images</h3>

        <SmartImageUploader
          fieldName="images"
          control={control}
          setValue={setValue}
        />
      </div>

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

      {/* =====================
          ACTIONS
      ===================== */}
      <div className={classes.actions}>
        <button
          type="button"
          className={classes.approveBtn}
          disabled={isSubmitting}
          onClick={onApprove}
        >
          Approve
        </button>

        <button
          type="submit"
          className={classes.submitBtn}
          disabled={isSubmitting || !isValid}
        >
          {isSubmitting ? "Rejecting..." : "Reject"}
        </button>
      </div>
    </form>
  );
};
