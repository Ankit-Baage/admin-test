import React, { useCallback, useEffect, useState } from "react";

import { orderTableColumnsConfig } from "./orderTableColumnsConfig";
import { Table } from "../../../component/table/Table";
import { useDispatch, useSelector } from "react-redux";
import { openModal } from "../../../store/modalSlice";
import { useGetOrderByIdQuery } from "../../../services/orderApiSlice";

export const OrderTablePage = ({ data }) => {
  const [columnDefs, setColumnDefs] = useState([]);
  const [orderId, setOrderId] = useState(null);

  const { data: orderDetails, isLoading } = useGetOrderByIdQuery(orderId, {
    skip: !orderId, // Avoid unnecessary API calls
  });

  const dispatch = useDispatch();
  console.log("orderDetails ", orderDetails)
  const handleOpenModal = useCallback(
    (rowData, identifier) => {
      setOrderId(rowData.id)
      console.log(rowData.order_id)
      dispatch(
        openModal({
          component: "DynamicForm",
          uiData: {
            heading: "View And Verify",
            primaryButtonLabel: "Verify",
            isGridRequired: true,
          },
          configData: {
            ...orderDetails,
            identifier,
          },
          operationType: identifier,
          module: "order",
        })
      );
    },
    [dispatch]
  );

  useEffect(() => {
    setColumnDefs(orderTableColumnsConfig["order"](handleOpenModal));
  }, [handleOpenModal]);

  return <Table data={data} columns={columnDefs} />;
};
