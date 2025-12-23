import { useForm } from "react-hook-form";
import { FormInput } from "../../shared/formElements/formInput/FormInput";
import { FormCheckboxChips } from "../../shared/formElements/formCheckBoxChip/FormCheckBoxChip";
import { FormImagePreviewAndUpload } from "../../shared/formElements/FormImagePreviewAndUpload/FormImagePreviewAndUpload";
import { FormTextarea } from "../../shared/formElements/formTextarea/FormTextarea";
import classes from "./orderDetailForm.module.css";

export const OrderDetailForm = ({ initialValues, onSubmit, isSubmitting }) => {
  const { register, watch, setValue } = useForm({
    defaultValues: {
      approval_status_code: initialValues.approval_status_code,
      url: initialValues.url || "",
    },
  });

  const approvalStatus = watch("approval_status_code");
  const url = watch("url");

  const isApprovalChanged =
    approvalStatus !== initialValues.approval_status_code; // ✅ condition

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const payload = {
      payment_id: initialValues.payment_id,
      status: approvalStatus,
      url,
    };
    console.log("Form submitted payload:", payload);
    onSubmit(payload);
  };

  return (
    <form className={classes.form} onSubmit={handleFormSubmit}>
      <div className={classes.columnsWrapper}>
        {/* LEFT */}
        <div className={classes.leftSection}>
          <h3 className={classes.sectionTitle}>Order Info</h3>

          {/* Read-only fields */}
          <FormInput id="order_id" label="Order ID" value={initialValues.order_id} readOnly />
          <FormInput id="payment_id" label="Payment ID" value={initialValues.payment_id} readOnly />
          <FormInput id="transaction_id" label="Transaction ID" value={initialValues.transaction_id} readOnly />
          <FormInput id="rz_order_id" label="RazorPay Order ID" value={initialValues.rz_order_id} readOnly />

          {/* Editable checkbox */}
          <FormCheckboxChips
            id="approval_status_code"
            label="Status"
            options={[
              { id: "1", label: "Approved" },
              { id: "2", label: "Rejected" },
            ]}
            watch={watch}
            setValue={setValue}
            register={register}
          />
        </div>

        {/* RIGHT */}
        <div className={classes.rightSection}>
          <h3 className={classes.sectionTitle}>Payment Details</h3>
          <FormTextarea
            id="payment_details"
            label="Payment Details"
            rows={12}
            value={initialValues.payment_details}
            readOnly
          />
        </div>
      </div>

      {/* IMAGE */}
      <div className={classes.section}>
        <h3 className={classes.sectionTitle}>Banner Image</h3>
        <FormImagePreviewAndUpload id="url" url={url} register={register} setValue={setValue} />
      </div>

      {/* ACTIONS */}
      <div className={classes.actions}>
        <button
          type="submit"
          className={classes.submitBtn}
          disabled={!isApprovalChanged || isSubmitting} // ✅ disabled if not changed
        >
          {isSubmitting ? "Updating..." : "Update Order"}
        </button>
      </div>
    </form>
  );
};
