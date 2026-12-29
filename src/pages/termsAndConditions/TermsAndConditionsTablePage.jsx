import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router";

import { Table } from "../../components/Table";

import { termsAndConditionsTableColumnsConfig } from "./TermsAndConditionsTableColumnDef";

import { useGetTermsAndConditionsListQuery } from "../../services/terms";

export const TermsAndConditionsTablePage = () => {
  const navigate = useNavigate();

  const { filters } = useFilters("terms");
  const list = useGetTermsAndConditionsListQuery(filters);

  const handleNavigateToDetail = useCallback(
    (id) => {
      navigate(`/terms_and_conditions/${id}`);
    },
    [navigate],
  );

  const columnDefs = useMemo(
    () => termsAndConditionsTableColumnsConfig(handleNavigateToDetail),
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
