import { useCallback } from "react";
import { Table } from "../../components/Table";
import { useNavigate } from "react-router";

import { masterSpareColumnConfig } from "./masterSpareColumnConfig";

export const MasterSpareTablePage = ({ data }) => {
  const navigate = useNavigate();
  const handleVariant = useCallback(
    (rowData) => {
      const queryParams = new URLSearchParams({
        brand: rowData.brand,
        model: rowData.model,
      }).toString();
      navigate(`variants?${queryParams}`);
    },
    [navigate],
  );

  const columnDefs = masterSpareColumnConfig(handleVariant);

  return <Table data={data} columns={columnDefs} />;
};
