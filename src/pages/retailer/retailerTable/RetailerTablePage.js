import React, { useCallback, useEffect, useState } from "react";

import { retailerTableColumnsConfig } from "./retailerTableColumnsConfig";
import { Table } from "../../../component/table/Table";
import { onOpen } from "../../../store/retailerActionModalSlice";
import { useDispatch } from "react-redux";
import { openModal } from "../../../store/modalSlice";
import { useNavigate } from "react-router-dom";

export const RetailerTablePage = ({ data }) => {
  const [columnDefs, setColumnDefs] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleNavigateToDetail = useCallback(
    (rowData) => {
      console.log(rowData);

      navigate(`${rowData.id}`);
    },

    [navigate]
  );

  useEffect(() => {
    setColumnDefs(retailerTableColumnsConfig["retailer"](handleNavigateToDetail));
  }, [handleNavigateToDetail]);

  return <Table data={data} columns={columnDefs} />;
};
