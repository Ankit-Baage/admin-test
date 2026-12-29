import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo } from "react";

import { refundInitiationTableColumnsConfig } from "./refundInitiationTableColumnsConfig";

import { Table } from "../../components/Table";
import { useNavigate } from "react-router";

import { useGetRefundInitiationListQuery } from "../../services/refundInitiation";

export const RefundInitiationTablePage = () => {
  const { filters } = useFilters("search");
  const list = useGetRefundInitiationListQuery(filters);

  const navigate = useNavigate();

  const handleNavigateToDetail = useCallback(
    (refundInitiationId) => {
      navigate(`/refund_payments/${refundInitiationId}`);
    },
    [navigate],
  );
  const columnDefs = useMemo(
    () => refundInitiationTableColumnsConfig(handleNavigateToDetail),
    [handleNavigateToDetail],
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
