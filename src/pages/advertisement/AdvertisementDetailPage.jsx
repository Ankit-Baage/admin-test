import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router";

import {
  useGetAdvertisementByIdQuery,
  useDeleteAdvertisementMutation,
  useUpdateAdvertisementMutation,
} from "../../services/advertisement";

import { AdvertisementDetailForm } from "../../components/advertisemnt/AdvertisementDetailForm";

import classes from "./advertisementDetailPage.module.css";

export const AdvertisementDetailPage = () => {
  // ✅ Always convert param to number
  const { advertisementId: adId } = useParams();
  const advertisementId = Number(adId);

  const navigate = useNavigate();

  const { data: advertisementData, isLoading } = useGetAdvertisementByIdQuery(
    advertisementId,
    {
      enabled: Boolean(advertisementId),
    },
  );

  const updateState = useUpdateAdvertisementMutation();
  const updateAdvertisement = updateState.mutateAsync;

  const deleteState = useDeleteAdvertisementMutation();
  const deleteAdvertisement = deleteState.mutateAsync;

  /* ---------- Update ---------- */
  const handleSubmit = async (formData) => {
    try {
      await updateAdvertisement({
        id: advertisementId, // number ✅
        ...formData,
      });

      toast.success("Updated successfully!");
      navigate("/advertisement");
    } catch (err) {
      toast.error(err?.data?.message || "Update failed.");
    }
  };

  /* ---------- Delete ---------- */
  const handleDelete = async () => {
    if (!window.confirm("Delete this advertisement?")) return;

    try {
      const response = await deleteAdvertisement(advertisementId);

      toast.success(
        response?.message?.diplayMessage || "Deleted successfully!",
      );

      navigate("/advertisement");
    } catch (err) {
      toast.error(err?.data?.message || "Delete failed.");
    }
  };

  if (isLoading) return null; // or <Loader />

  return (
    <div className={classes.wrapper}>
      <h2 className={classes.pageTitle}>Edit Advertisement</h2>

      <AdvertisementDetailForm
        initialValues={advertisementData}
        onSubmit={handleSubmit}
        onDelete={handleDelete}
        isSubmitting={updateState.isPending}
        isDeleting={deleteState.isPending}
      />
    </div>
  );
};
