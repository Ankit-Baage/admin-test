import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { advertisementTableColumnsConfig } from "./advertisementTableColumnDef";
import { Table } from "../../components/Table";

import { useGetAdvertisementListQuery } from "../../services/advertisement";

export const AdvertisementTablePage = () => {
  const [columnDefs, setColumnDefs] = useState([]);
  const navigate = useNavigate();

  const { filters } = useFilters("advertisement");
  const list = useGetAdvertisementListQuery(filters);

  const handleNavigateToDetail = useCallback(
    (rowData) => {
      navigate(`${rowData.id}`);
    },

    [navigate],
  );

  useEffect(() => {
    setColumnDefs(
      advertisementTableColumnsConfig["advertisement"](handleNavigateToDetail),
    );
  }, [handleNavigateToDetail]);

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
