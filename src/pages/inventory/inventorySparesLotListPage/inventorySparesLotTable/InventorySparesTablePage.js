import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { inventorySparesTableColumnsConfig } from "./inventorySparesTableColumnDef";
import { Table } from "../../../../component/table/Table";

export const InventorySparesTablePage = ({ data }) => {
  const [columnDefs, setColumnDefs] = useState([]);
  const navigate = useNavigate();

  /* -------- handlers required by column config -------- */

  const handleNavigateToLotList = useCallback(
    (requestId) => {
      navigate(`/inventory/spares/${requestId}`);
    },
    [navigate]
  );

  const handleOpenModal = useCallback((rowData) => {
    console.log("Open modal for", rowData);
  }, []);

  const handleDownload = useCallback((rowData) => {
    console.log("Download", rowData);
  }, []);

  /* -------- build columns once -------- */

  useEffect(() => {
    setColumnDefs(
      inventorySparesTableColumnsConfig(
        handleOpenModal,
        handleDownload,
        handleNavigateToLotList
      )
    );
  }, [handleOpenModal, handleDownload, handleNavigateToLotList]);

  return <Table data={data} columns={columnDefs} />;
};
