import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo } from "react";

import { refundTableColumnsConfig } from "./refundTableColumnsConfig";

import { Table } from "../../components/Table";
import { useNavigate } from "react-router";

import { useGetRefundListQuery } from "../../services/refund";

const statusMap = {
  Approve: 15,
  Reject: 21,
};

export const RefundTablePage = () => {
  const { filters } = useFilters("search");
  const list = useGetRefundListQuery(filters);

  const navigate = useNavigate();

  const handleNavigateToDetail = useCallback(
    (refundId) => {
      navigate(`/refunds/${refundId}`);
    },
    [navigate],
  );
  const columnDefs = useMemo(
    () => refundTableColumnsConfig(handleNavigateToDetail),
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
