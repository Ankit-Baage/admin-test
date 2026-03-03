import React, { useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { bulkSparesTableColumnsConfig } from "./bulkSparesTableColumnDef";

import { Table } from "../../../../component/table/Table";
import { CategoryPageSkeleton } from "../../../../component/skeleton/CategoryPageSkeleton";
import { selectBulkSparesFilterState } from "../../../../store/bulk/bulkSparesFilterSlice";
import {
  selectBulkSpares,
  useGetBulkSpareListQuery,
} from "../../../../services/bulk/spares/bulkSparesApiSlice";
import { cancellationsListSlice } from "../../../../services/cancellation/cancellationApiSlice";

export const BulkSparesTablePage = () => {
  const navigate = useNavigate();

  /* ✅ Get filters from redux */
  const { seller_id, status } = useSelector(selectBulkSparesFilterState);

  /* ✅ Call RTK Query with filters */
  const { isLoading, isError, isSuccess, isFetching } = useGetBulkSpareListQuery({
    seller_id,
    status,
  });

  /* ✅ Get normalized data from entity adapter */
  const bulkSpareList = useSelector(selectBulkSpares);

  const handleNavigate = useCallback(
    (request_id) => {
      navigate(`/bulk_deals/spares/${request_id}`);
    },
    [navigate],
  );

  const handleDownload = useCallback(() => {
    // handle download logic here
  }, []);

  const columnDefs = useMemo(
    () => bulkSparesTableColumnsConfig(handleDownload, handleNavigate),
    [handleDownload, handleNavigate],
  );

 if (isError)
  return (
    <div
      className={cancellationsListSlice.box__error}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
        color: "#ff6f3f",
        fontFamily: "Poppins, sans-serif",
        fontSize: "16px",
        fontWeight: 500,
        textAlign: "center",
      }}
    >
      Something went wrong
    </div>
  );

  return isSuccess ? (
    <Table data={bulkSpareList} columns={columnDefs} loading={isLoading} isFetching={isFetching}/>
  ) : (
    <CategoryPageSkeleton />
  );
};
