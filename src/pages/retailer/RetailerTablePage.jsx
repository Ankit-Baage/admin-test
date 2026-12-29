import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo } from "react";

import { retailerTableColumnsConfig } from "./retailerTableColumnsConfig";

import { useNavigate } from "react-router";

import { useGetRetailersListQuery } from "../../services/retailer";

import { Table } from "../../components/Table";

export const RetailerTablePage = () => {
  const navigate = useNavigate();
  const { filters } = useFilters("search");
  const list = useGetRetailersListQuery(filters);

  const handleNavigateToDetail = useCallback(
    (rowData) => {
      console.log(rowData);

      navigate(`${rowData.id}`);
    },

    [navigate],
  );
  const columnDefs = useMemo(
    () => retailerTableColumnsConfig(handleNavigateToDetail),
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
