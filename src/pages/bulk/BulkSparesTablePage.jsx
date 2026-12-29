import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo, useState } from "react";

import { useNavigate } from "react-router";

import { bulkSparesTableColumnsConfig } from "./bulkSparesTableColumnDef";

import { Table } from "../../components/Table";

import {
  useGetBulkSpareListQuery,
  useApproveBulkDealRequestMutation,
  useRejectBulkDealRequestMutation,
} from "../../services/bulk";

import { toast } from "react-toastify";
import { InventorySpareForm } from "../../components/inventory/InventorySpareForm";
import { Modal } from "../../components/inventory/Modal";
import { useSpreadsheetDownload } from "../../services/fileMutations";

export const BulkSparesTablePage = () => {
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { mutateAsync: rejectRequest } = useRejectBulkDealRequestMutation();
  const { mutateAsync: approveRequest } = useApproveBulkDealRequestMutation();

  const { filters } = useFilters("seller");
  const list = useGetBulkSpareListQuery(filters);

  const handleNavigate = useCallback(
    (request_id) => {
      navigate(`/bulk_deals/spares/${request_id}`);
    },
    [navigate],
  );

  const { mutate: handleDownload } = useSpreadsheetDownload("bulk");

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

  const columnDefs = useMemo(
    () =>
      bulkSparesTableColumnsConfig(
        handleOpenModal,
        handleDownload,
        handleNavigate,
      ),
    [handleDownload, handleNavigate, handleOpenModal],
  );

  return (
    <ListBoundary query={list}>
      <Table
        data={list.data}
        columns={columnDefs}
        isFetching={list.isFetching}
      />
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
    </ListBoundary>
  );
};
