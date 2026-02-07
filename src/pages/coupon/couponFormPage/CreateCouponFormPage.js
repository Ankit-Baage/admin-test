import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import classes from "./createCouponFormPage.module.css";
import { useCreateCouponMutation } from "../../../services/coupon/couponMutationApiSlice";
import { FormInput } from "../../../component/shared/formElements/formInput/FormInput";
import { FormCalendar } from "../../../component/shared/formElements/formCalendar/FormCalendar";
import { FormRichText } from "../../../component/shared/formElements/formRichText/FormRichtext";
import { FormCheckboxChips } from "../../../component/shared/formElements/formCheckBoxChip/FormCheckBoxChip";
import { ddMMyyyyToSeconds, ddMMyyyyToTimestamp } from "../../../utils/dateFormatter";
import { toast } from "react-toastify";

const categories = [
  { id: 5, label: "VRP" },
  { id: 6, label: "Spares" },
  { id: 7, label: "New Phones" },
  { id: 8, label: "Open Box" },
  { id: 9, label: "Prexo" },
];
const memberships = [
  { id: 1, label: "Silver" },
  { id: 2, label: "Gold" },
  { id: 3, label: "Platinum" },
];

export const CreateCouponFormPage = () => {
  const navigate = useNavigate();
  const [createCoupon, { isLoading: isSubmitting }] = useCreateCouponMutation();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isValid, errors },
  } = useForm({
    defaultValues: {
      code: "",
      category_id: [],
      start_date: "",
      end_date: "",
      description: "",
      min_order_value: "",
      max_redeemable_amount: "",
      discount_value: "",
      discount_type: "",
      membership: [],
    },
    mode: "onChange",
  });

  // Register ReactQuill manually for description validation
  useEffect(() => {
    register("description", {
      required: "Coupon description is required",
      validate: (val) => {
        const text = new DOMParser()
          .parseFromString(val || "", "text/html")
          .body.textContent.trim();
        return text.length > 0 || "Coupon description is required";
      },
    });
  }, [register]);

  const onSubmit = async (values) => {
    try {
      const payload = {
        ...values,

        // convert back to milliseconds
        start_date: values.start_date
          ? ddMMyyyyToSeconds(values.start_date)
          : null,

        end_date: values.end_date ? ddMMyyyyToSeconds(values.end_date) : null,
      };

      const response = await createCoupon(payload).unwrap();
      toast.success(
        response?.message?.displayMessage || "Coupon Created Successfully"
      );

      navigate("/coupons"); // redirect after success
    } catch (err) {
      toast.error(
        err?.data?.message?.displayMessage ||
          err?.error ||
          "Failed to create Coupon"
      );
    }
  };

  return (
    <div className={classes.box}>
      <h1 className={classes.box__title}>Create Coupon</h1>
      <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
        {/* -------------------- BASIC INFO -------------------- */}
        <div className={classes.section}>
          <h3 className={classes.sectionTitle}>Coupon Information</h3>
          <div className={classes.grid}>
            <FormInput
              id="code"
              label="Coupon Code"
              register={register}
              validation={{ required: "Coupon Code required" }}
              error={errors.code?.message}
              required
            />
            <FormCalendar
              id="start_date"
              label="Start Date"
              watch={watch}
              setValue={setValue}
              register={register}
              required
              error={errors.start_date?.message}
            />
            <FormCalendar
              id="end_date"
              label="End Date"
              watch={watch}
              setValue={setValue}
              register={register}
              required
              error={errors.end_date?.message}
            />
          </div>
        </div>

        {/* -------------------- DESCRIPTION -------------------- */}
        <div className={classes.section}>
          <FormRichText
            id="description"
            label="Coupon Description"
            value={watch("description")}
            onChange={(val) =>
              setValue("description", val, { shouldValidate: true })
            }
            required
            error={errors.description?.message}
          />
        </div>

        {/* -------------------- CATEGORIES -------------------- */}
        <div className={classes.section}>
          <h3 className={classes.sectionTitle}>Applicable On Category</h3>
          <FormCheckboxChips
            id="category_id"
            label="Categories"
            options={categories}
            watch={watch}
            setValue={setValue}
            register={register}
            validation={{ required: "Category is required" }}
            error={errors.category_id?.message}
            required
          />
        </div>
        <div className={classes.section}>
          <h3 className={classes.sectionTitle}>Applicable On Member Type</h3>
          <FormCheckboxChips
            id="membership"
            label="Membership Type"
            options={memberships}
            watch={watch}
            setValue={setValue}
            register={register}
            validation={{ required: "Membership Type is required" }}
            error={errors.membership?.message}
            required
          />
        </div>

        {/* -------------------- PRICING -------------------- */}
        <div className={classes.section}>
          <h3 className={classes.sectionTitle}>Pricing Information</h3>
          <div className={classes.grid}>
            <FormInput
              id="min_order_value"
              label="Min Order Value"
              register={register}
              validation={{ required: "Min Order Value is required" }}
              error={errors.min_order_value?.message}
              required
            />
            <FormInput
              id="max_redeemable_amount"
              label="Max Redeemable Amount"
              register={register}
              validation={{ required: "Max Redeemable Amount is required" }}
              error={errors.max_redeemable_amount?.message}
              required
            />
            <FormInput
              id="discount_value"
              label="Discount Value"
              register={register}
              validation={{ required: "Discount Value is required" }}
              error={errors.discount_value?.message}
              required
            />
            <FormInput
              id="discount_type"
              label="Discount Type"
              register={register}
              validation={{ required: "Discount Type is required" }}
              error={errors.discount_type?.message}
              required
            />
          </div>
        </div>

        {/* -------------------- ACTIONS -------------------- */}
        <div className={classes.actions}>
          <button
            type="submit"
            className={classes.submitBtn}
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? "Creating..." : "Create Coupon"}
          </button>
        </div>
      </form>
    </div>
  );
};
