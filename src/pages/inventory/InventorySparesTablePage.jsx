import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { inventorySparesTableColumnsConfig } from "./inventorySparesTableColumnDef";
import { Table } from "../../components/Table";

import { toast } from "react-toastify";
import { useSpreadsheetDownload } from "../../services/fileMutations";
import { InventorySpareForm } from "../../components/inventory/InventorySpareForm";
import { Modal } from "../../components/inventory/Modal";
import {
  useApproveRequestMutation,
  useRejectRequestMutation,
} from "../../services/inventory";

export const InventorySparesTablePage = ({ data }) => {
  const [columnDefs, setColumnDefs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const { mutateAsync: rejectRequest } = useRejectRequestMutation();
  const { mutateAsync: approveRequest } = useApproveRequestMutation();

  /* -------- handlers required by column config -------- */

  const handleNavigateToLotList = useCallback(
    (requestId) => {
      navigate(`/inventory/spares/${requestId}`);
    },
    [navigate],
  );

  const { mutate: handleDownload } = useSpreadsheetDownload("inventory");

  const handleOpenModal = useCallback((rowData) => {
    setSelectedRow(rowData);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRow(null);
  };

  const handleReject = async (formData) => {
    if (!selectedRow) return;

    const toastId = toast.loading("Rejecting request...");

    try {
      setIsSubmitting(true);

      const response = await rejectRequest({
        request_id: selectedRow.request_id,
        remarks: formData.remarks,
      });

      toast.update(toastId, {
        render: response?.message?.displayMessage || "Rejected successfully",
        type: "success",
        isLoading: false,
        autoClose: 2000,
      });

      handleCloseModal();
    } catch (error) {
      toast.update(toastId, {
        render:
          error?.data?.message?.displayMessage || "Failed to reject request",
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* -------------------- APPROVE -------------------- */
  const handleApprove = async () => {
    if (!selectedRow) return;

    const toastId = toast.loading("Approving request...");

    try {
      setIsSubmitting(true);

      const response = await approveRequest({
        request_id: selectedRow.request_id,
      });

      toast.update(toastId, {
        render: response?.message?.displayMessage || "Approved successfully",
        type: "success",
        isLoading: false,
        autoClose: 2000,
      });

      handleCloseModal();
    } catch (error) {
      toast.update(toastId, {
        render:
          error?.data?.message?.displayMessage || "Failed to approve request",
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* -------- build columns once -------- */

  useEffect(() => {
    setColumnDefs(
      inventorySparesTableColumnsConfig(
        handleOpenModal,
        handleDownload,
        handleNavigateToLotList,
      ),
    );
  }, [handleOpenModal, handleDownload, handleNavigateToLotList]);

  return (
    <>
      <Table data={data} columns={columnDefs} />
      <Modal
        isOpen={isModalOpen}
        title="Approve or Reject Spare Request"
        onClose={handleCloseModal}
      >
        <InventorySpareForm
          initialValues={selectedRow}
          onSubmit={handleReject}
          onApprove={handleApprove}
          isSubmitting={isSubmitting}
        />
      </Modal>
    </>
  );
};
