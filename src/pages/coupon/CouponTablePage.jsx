import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";
import { useCallback, useMemo } from "react";

import { couponTableColumnsConfig } from "./couponTableColumnDef";
import { Table } from "../../components/Table";

import { useNavigate } from "react-router";

import { useGetCouponsListQuery } from "../../services/coupon";

export const CouponTablePage = () => {
  const navigate = useNavigate();

  const { filters } = useFilters("search");
  const list = useGetCouponsListQuery(filters);

  const handleNavigateToDetail = useCallback(
    (cancellationId) => {
      navigate(`/coupons/${cancellationId}`);
    },
    [navigate],
  );

  const columnDefs = useMemo(
    () => couponTableColumnsConfig(handleNavigateToDetail),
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
