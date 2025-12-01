import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { useGetRetailerByIdQuery } from "../../../services/retailersApiSlice";
import { useUpdateRetailerListMutation } from "../../../services/updateRetailerApiSlice";

import { FormInput } from "../../../component/dynamicForm/formInput/FormInput";
import { FormSelect } from "../../../component/dynamicForm/formSelect/FormSelect";
import { FormUploadInput } from "../../../component/dynamicForm/formUploadInput/FormUploadInput";

import classes from "./retailerDetailPage.module.css";

export const RetailerDetailPage = () => {
  const { retailerId } = useParams();

  // Fetch retailer data
  const { data, isLoading } = useGetRetailerByIdQuery(retailerId);

  // Mutation for updating retailer
  const [updateRetailer, { isLoading: isUpdating }] = useUpdateRetailerListMutation();

  // Store initial values to compare changes
  const initialValuesRef = useRef(null);

  // React Hook Form
  const { register, setValue, handleSubmit } = useForm({
    defaultValues: {
      name: "",
      email_address: "",
      phone_number: "",
      gst_number: "",
      pan_number: "",
      aadhar_number: "",
      p_status_id: "",
      pan_image_url: "",
      aadhar_image_url: "",
    },
  });

  // Fill form and store initial values when data loads
  useEffect(() => {
    if (!data) return;

    const formFields = [
      "name",
      "email_address",
      "phone_number",
      "gst_number",
      "pan_number",
      "aadhar_number",
    ];

    formFields.forEach((field) => setValue(field, data[field] || ""));

    const statusValue = [0, 1, 2].includes(data.p_status_id) ? "" : data.p_status_id;
    setValue("p_status_id", statusValue);

    setValue("pan_image_url", data.pan_image_url || "");
    setValue("aadhar_image_url", data.aadhar_image_url || "");

    initialValuesRef.current = {
      p_status_id: statusValue,
      pan_image_url: data.pan_image_url || "",
      aadhar_image_url: data.aadhar_image_url || "",
    };
  }, [data, setValue]);

  const onSubmit = async (values) => {
    const initial = initialValuesRef.current;

    // Check if anything changed
    if (
      initial.p_status_id === Number(values.p_status_id) &&
      initial.pan_image_url === values.pan_image_url &&
      initial.aadhar_image_url === values.aadhar_image_url
    ) {
      toast.info("No changes made.");
      return;
    }

    try {
      await updateRetailer({
        id: retailerId,
        status: Number(values.p_status_id),
        pan_image_url: values.pan_image_url,
        aadhar_image_url: values.aadhar_image_url,
      }).unwrap();

      toast.success("Retailer updated successfully!");
    } catch (e) {
      console.error(e);
      toast.error("Failed to update retailer.");
    }
  };

  if (isLoading) return <div className={classes.loading}>Loading retailer details...</div>;

  const statusOptions = [
    { id: 3, label: "Verified" },
    { id: 4, label: "Rejected" },
  ];

  return (
    <div className={classes.wrapper}>
      <h2 className={classes.pageTitle}>Retailer Details</h2>

      <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
        {/* --- BASIC INFO --- */}
        <div className={classes.section}>
          <h3 className={classes.sectionTitle}>Basic Information</h3>
          <div className={classes.grid}>
            <FormInput id="name" label="Name" type="text" disabled register={register} />
            <FormInput id="email_address" label="Email Address" type="email" disabled register={register} />
            <FormInput id="phone_number" label="Phone Number" type="number" disabled register={register} />
            <FormInput id="gst_number" label="GST Number" type="text" disabled register={register} />
            <FormInput id="pan_number" label="PAN Number" type="text" disabled register={register} />
            <FormInput id="aadhar_number" label="Aadhar Number" type="text" disabled register={register} />
          </div>
        </div>

        {/* --- STATUS --- */}
        <div className={classes.section}>
          <h3 className={classes.sectionTitle}>Verification Status</h3>
          <div className={classes.singleField}>
            <FormSelect
              id="p_status_id"
              label="Choose Status"
              options={statusOptions}
              register={register}
              disabled={false} // Only active field
            />
          </div>
        </div>

        {/* --- DOCUMENTS --- */}
        <div className={classes.section}>
          <h3 className={classes.sectionTitle}>Documents</h3>
          <div className={classes.grid}>
            <FormUploadInput
              id="pan_image_url"
              label="PAN Image"
              url={data?.pan_image_url}
              onChange={(id, url) => setValue("pan_image_url", url)}
              disabled={false} // allow re-upload
            />
            <FormUploadInput
              id="aadhar_image_url"
              label="Aadhar Image"
              url={data?.aadhar_image_url}
              onChange={(id, url) => setValue("aadhar_image_url", url)}
              disabled={false}
            />
          </div>
        </div>

        {/* --- SUBMIT BUTTON --- */}
        <div className={classes.actions}>
          <button className={classes.submitBtn} type="submit" disabled={isUpdating}>
            {isUpdating ? "Updating..." : "Update Status"}
          </button>
        </div>
      </form>
    </div>
  );
};
