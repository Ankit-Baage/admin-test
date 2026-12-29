import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo } from "react";

import { useNavigate, useParams } from "react-router";

import { Table } from "../../components/Table";

import { bulkSpareLotListTableColumnsConfig } from "./bulkSpareLotListTableColumnDef";
import { useGetBulkSpareLotListQuery } from "../../services/bulk";

export const BulkSpareLotListTablePage = () => {
  const navigate = useNavigate();
  const { filters } = useFilters("seller");
  const { request_id } = useParams();
  const list = useGetBulkSpareLotListQuery({ ...filters, request_id });

  const handleNavigate = useCallback(
    (lotId) => {
      navigate(`/bulk_deals/spares/${request_id}/items/${lotId}`);
    },
    [navigate, request_id],
  );

  const handleDownload = useCallback(() => {
    // handle download logic here
  }, []);

  const columnDefs = useMemo(
    () => bulkSpareLotListTableColumnsConfig(handleDownload, handleNavigate),
    [handleDownload, handleNavigate],
  );

  return (
    <ListBoundary query={list}>
      <Table
        data={list.data}
        columns={columnDefs}
        isFetching={list.isFetching}
      />
    </ListBoundary>
  );
};
