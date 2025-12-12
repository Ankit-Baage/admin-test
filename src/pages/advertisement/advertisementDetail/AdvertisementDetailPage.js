import React, { useRef } from "react";
import classes from "./advertisementDetailPage.module.css";
import { useNavigate, useParams } from "react-router-dom";
import { useGetAdvertisementByIdQuery } from "../../../services/advertisementApiSlice";
import {
  useAddAdvertisementMutation,
  useDeleteAdvertisementListMutation,
  useUpdateAdvertisementListMutation,
} from "../../../services/updateAdvertisementSlice";
import { useForm } from "react-hook-form";
import { AdvertisementForm } from "../../../component/advertisemnt/advertisementForm/AdvertisementForm";
import { toast } from "react-toastify";

export const AdvertisementDetailPage = () => {
  const { advertisementId } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(advertisementId);

  const { data, isLoading } = useGetAdvertisementByIdQuery(advertisementId, {
    skip: !isEditMode,
  });

  const [deleteAdvertisementList, deleteState] =
    useDeleteAdvertisementListMutation();
  const [addAdvertisement, addState] = useAddAdvertisementMutation();
  const [updateAdvertisementList, updateState] =
    useUpdateAdvertisementListMutation();

  const initialValues = data || {
    id: "",
    media_type: "",
    page: "",
    category: "",
    url: "",
    url_2: "",
    sequence: "",
    navigate_to_page: "",
    params: "",
    tag: "",
    alt: "",
  };

  const handleSubmit = async (formData) => {
    try {
      if (isEditMode) {
        await updateAdvertisementList({
          id: advertisementId,
          ...formData,
        }).unwrap();
        toast.success("Updated successfully!");
      } else {
        await addAdvertisement(formData).unwrap();
        toast.success("Added successfully!");
        
      }
      navigate(-1);
    } catch (err) {
      toast.error("Failed.");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this variant?")) return;
    try {
      await deleteAdvertisementList(advertisementId).unwrap();
      toast.success("Deleted!");
      navigate(-1);
    } catch (err) {
      toast.error("Failed.");
    }
  };

  return (
    <div className={classes.wrapper}>
      {" "}
      <h2 className={classes.pageTitle}>
        {" "}
        {isEditMode ? "Edit Advertisement" : "Add Advertisement"}{" "}
      </h2>
      <AdvertisementForm
        initialValues={initialValues}
        isEditMode={isEditMode}
        onSubmit={handleSubmit}
        onDelete={handleDelete}
        isSubmitting={addState.isLoading || updateState.isLoading}
        isDeleting={deleteState.isLoading}
      />
    </div>
  );
};
