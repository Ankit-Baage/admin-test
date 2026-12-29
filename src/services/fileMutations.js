import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  bulkDealDownloadRequest,
  inventorySparesDownloadFailedRequest,
  inventorySparesDownloadRequest,
  inventorySparesRescanRequest,
  uploadBulkImage,
  uploadImageRequest,
  uploadSpareImage,
} from "./files";

const uploads = {
  image: uploadImageRequest,
  bulk: uploadBulkImage,
  spare: uploadSpareImage,
};

export function useImageUpload(type = "image") {
  return useMutation({
    gcTime: 0,
    mutationFn: async ({ file, params }) => {
      const result = await uploads[type](file, params);
      const url = result?.fileUrl ?? result?.data?.fileUrl ?? result?.data?.url ?? result?.url;
      if (typeof url !== "string" || !url.trim()) {
        throw new Error("Upload returned no image URL");
      }
      return url;
    },
    onError: () => toast.error("Image upload failed. Please try again."),
  });
}

const downloads = {
  bulk: bulkDealDownloadRequest,
  inventory: inventorySparesDownloadRequest,
  invalidImages: inventorySparesDownloadFailedRequest,
};

export function useSpreadsheetDownload(type) {
  return useMutation({
    gcTime: 0,
    mutationFn: async (requestId) => {
      const bytes = await downloads[type]({ category: "spares", requestId });
      const file = new Blob([bytes], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const link = document.createElement("a");
      const url = URL.createObjectURL(file);
      try {
        link.href = url;
        link.download = `mobiGarage_${requestId}.xlsx`;
        document.body.appendChild(link);
        link.click();
      } finally {
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    },
    onSuccess: () => toast.success("Download started"),
    onError: () => toast.error("Unable to download spreadsheet"),
  });
}

export function useInventoryRescan() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (requestId) => {
      await inventorySparesRescanRequest({ category: "spares", requestId });
    },
    onSuccess: async (_, inventoryId) => {
      await client.invalidateQueries({
        queryKey: ["inventory", "getInventorySpareLotList", { inventory_id: inventoryId }],
      });
      toast.success("Rescan completed!");
    },
    onError: () => toast.error("Error while rescanning"),
  });
}
