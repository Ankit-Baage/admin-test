import React, { useCallback, useState } from "react";
import { toast } from "react-toastify";
import {
  ArrowDownTrayIcon,
  PresentationChartBarIcon,
} from "@heroicons/react/24/outline";
import {
  inventorySparesDownloadFailedRequest,
  inventorySparesRescanRequest,
} from "../../../../http-request/inventory/inventoryDownloadFile";

import classes from "./inventorySparesLotListFilterPage.module.css";

export const InventorySparesLotListFilterPage = ({ inventoryId }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isRescanning, setIsRescanning] = useState(false);

  const handleDownload = useCallback(async () => {
    if (!inventoryId) return toast.error("Invalid inventory ID");

    try {
      setIsDownloading(true);

      const fileData = await inventorySparesDownloadFailedRequest({
        category: "spares",
        requestId: inventoryId,
      });

      const blob = new Blob([fileData], {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = `mobiGarage_${inventoryId}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("Download completed!");
    } catch (err) {
      console.error("Error during download:", err);
      toast.error("Error while downloading");
    } finally {
      setIsDownloading(false);
    }
  }, [inventoryId]);

  const handleRescan = useCallback(async () => {
    if (!inventoryId) return toast.error("Invalid inventory ID");

    try {
      setIsRescanning(true);

      await inventorySparesRescanRequest({
        category: "spares",
        requestId: inventoryId,
      });

      toast.success("Rescan completed!");
    } catch (err) {
      console.error("Error during rescan:", err);
      toast.error("Error while rescanning");
    } finally {
      setIsRescanning(false);
    }
  }, [inventoryId]);

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <button className={classes.box__btn} onClick={handleRescan} disabled={isRescanning}>
          <PresentationChartBarIcon className={classes.icon} />
          {isRescanning ? "Rescanning..." : "Rescan"}
        </button>
        <button
          className={classes.box__btn}
          onClick={handleDownload}
          disabled={isDownloading}
        >
          <ArrowDownTrayIcon className={classes.icon} />
          {isDownloading ? "Downloading..." : "Download Invalid Images"}
        </button>
      </div>
    </div>
  );
};
