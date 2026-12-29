import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router";

import { Table } from "../../components/Table";
import { inventorySparesLotListTableColumnsConfig } from "./inventorySparesLotListTableColumnDef";

export const InventorySparesLotListTablePage = ({ data, inventoryId }) => {
  const navigate = useNavigate();
  const handleNavigateToLotDetail = useCallback(
    (lotItemId) => {
      navigate(`/inventory/spares/${inventoryId}/${lotItemId}`);
      console.log(lotItemId);
    },
    [inventoryId, navigate],
  );

  /* ---------- Build columns once ---------- */
  const columnDefs = useMemo(
    () => inventorySparesLotListTableColumnsConfig(handleNavigateToLotDetail),
    [handleNavigateToLotDetail],
  );

  return <Table data={data} columns={columnDefs} />;
};
