import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router";
import { Table } from "../../components/Table";
import { orderTableColumnsConfig } from "./orderTableColumnsConfig";

import { useGetOrdersListQuery } from "../../services/order";

export const OrderTablePage = () => {
  const navigate = useNavigate();

  const { filters } = useFilters("search");
  const list = useGetOrdersListQuery(filters);

  // Navigate to order detail page
  const handleNavigateToDetail = useCallback(
    (orderId) => {
      navigate(`/orders/${orderId}`);
    },
    [navigate],
  );

  // Column definitions for table
  const columnDefs = useMemo(
    () => orderTableColumnsConfig(handleNavigateToDetail),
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
