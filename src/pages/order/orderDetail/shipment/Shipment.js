
import { useMemo, useCallback } from "react";
import classes from "./shipment.module.css";

import { CustomSelectDropdown } from "../../../../component/customSelect/CustomSelectDropdown";
import { shipmentDetailTableColumnsConfig } from "./shipmentDetailTableColumnsConfig";
import { Table } from "../../../../component/table/Table";
import { ShipmentStatusBadge } from "../OrderDetailPage";
import { ArrowDownTrayIcon, ArrowUpTrayIcon } from "@heroicons/react/24/outline";
import { useLazyDownloadInvoiceQuery } from "../../../../services/order/orderApiSlice";

export const Shipment = ({ shipment, orderId, onChange }) => {
  const [triggerDownload, { isFetching }] = useLazyDownloadInvoiceQuery();
  const hasInvoice = useMemo(() => {
    if (shipment?.invoice_url) return true;

    return shipment?.items?.some((item) => item?.invoice_url);
  }, [shipment]);
  const columnDefs = useMemo(() => {
    if (!shipment?.category) return [];

    const hasVrp = shipment.category === "VRP";

    return shipmentDetailTableColumnsConfig.shipmentDetail(null, null, hasVrp);
  }, [shipment?.category]);

  // 🔥 FIXED FUNCTION (UI same, logic updated)
  const handleStatusSelect = useCallback(
    (statusId) => {
      if (!statusId || statusId === shipment.status_id) return;

      const selectedStatus = shipment.shipment_valid_status.find(
        (s) => Number(s.id) === Number(statusId),
      );
      
      onChange({
        shipment_id: shipment.shipment_id,
        status: Number(statusId),
        statusLabel: selectedStatus?.label,
        currentStatus: shipment.status,
      });
    },
    [shipment, onChange],
  );
  const handleDownloadInvoice = async () => {
    try {
      const res = await triggerDownload({
        orderId,
        shipment_id: shipment.shipment_id,
      }).unwrap();

      const url = res?.data?.invoice_url;

      if (!url) return;

    
      window.open(url, "_blank");

      // ✅ DOWNLOAD as PDF
      const link = document.createElement("a");
      link.href = url;
      link.download = "invoice.pdf"; // force .pdf name
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Download failed", err);
    }
  };
  // const handleDownloadInvoice = () => {
  //   const url =
  //     shipment?.invoice_url ||
  //     shipment?.items?.find((i) => i?.invoice_url)?.invoice_url;

  //   if (!url) return;

  //   const link = document.createElement("a");
  //   link.href = url;
  //   link.target = "_blank";
  //   link.download = "invoice.pdf";
  //   link.click();
  // };
  const validStatuses = shipment?.shipment_valid_status || [];
  const hasMultipleStatuses = validStatuses.length > 1;

  return (
    <div className={classes.box}>
      {/* HEADER + ACTIONS — one row on md+ */}
      <div className={classes.topBar}>
        <div className={classes.topBar__left}>
          <h2 className={classes.title}>{shipment?.title}</h2>
          <ShipmentStatusBadge status={shipment.status} showTitle={false} />
        </div>

        <div className={classes.topBar__right}>
          <div className={classes.actions__wrapper}>
            <CustomSelectDropdown
              placeholder="Change Status"
              options={validStatuses}
              value={shipment.status_id}
              onChange={handleStatusSelect}
              disabled={!hasMultipleStatuses}
            />
          </div>

          <button
            className={classes.uploadBtn}
            disabled={hasInvoice || isFetching}
          >
            <ArrowUpTrayIcon className={classes.btnIcon} />
            <span>Upload Invoice</span>
          </button>

          <button
            className={classes.downloadBtn}
            onClick={handleDownloadInvoice}
            disabled={!hasInvoice || isFetching}
          >
            <ArrowDownTrayIcon className={classes.btnIcon} />
            <span>{isFetching ? "Downloading..." : "Download Invoice"}</span>
          </button>
        </div>
      </div>

      <Table data={shipment?.items || []} columns={columnDefs} />
    </div>
  );
};


