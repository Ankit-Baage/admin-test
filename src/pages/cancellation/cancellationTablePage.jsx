import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo } from "react";

import { cancellationTableColumnsConfig } from "./cancellationTableColumnsConfig";
import { Table } from "../../components/Table";
import { useNavigate } from "react-router";

import { useGetCancellationsListQuery } from "../../services/cancellation";

export const CancellationTablePage = () => {
  const { filters } = useFilters("search");
  const list = useGetCancellationsListQuery(filters);

  const navigate = useNavigate();

  const handleNavigateToDetail = useCallback(
    (cancellationId) => {
      navigate(`/cancellations/${cancellationId}`);
    },
    [navigate],
  );

  const columnDefs = useMemo(
    () => cancellationTableColumnsConfig(handleNavigateToDetail),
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
