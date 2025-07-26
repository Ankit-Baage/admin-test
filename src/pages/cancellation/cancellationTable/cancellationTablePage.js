import React, { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { openModal } from "../../../store/modalSlice";

import { cancellationTableColumnsConfig } from "./cancellationTableColumnsConfig";
import { Table } from "../../../component/table/Table";
const statusMap = {
  Approve: 13,
  Reject: 20,
};

export const CancellationTablePage = ({ data }) => {
  const [columnDefs, setColumnDefs] = useState([]);
  const dispatch = useDispatch();

  const handleOpenModal = useCallback(
    (rowData, identifier) => {
      console.log("identifier:", identifier); // Optional debug

      dispatch(
        openModal({
          component: "DynamicForm",
          uiData: {
            heading: "Approve or Reject the request.",
            primaryButtonLabel: "Reject",
            secondaryButtonLabel: "Approve",
          },
          configData: {
            ...rowData,
            order_status: statusMap[identifier],
          },
          operationType: identifier,
          module: "cancellation",
        })
      );
    },
    [dispatch]
  );

  useEffect(() => {
    setColumnDefs(
      cancellationTableColumnsConfig["cancellation"](handleOpenModal)
    );
  }, [handleOpenModal]);

  return <Table data={data} columns={columnDefs} />;
};
