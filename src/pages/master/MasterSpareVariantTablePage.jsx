import { useNavigate } from "react-router";
import { masterSpareVariantTableColumnConfig } from "./masterSpareVariantColumnConfig";
import { Table } from "../../components/Table";

export const MasterSpareVariantTablePage = ({ data }) => {
  const navigate = useNavigate();

  const handleNavigate = (itemId) => {
    navigate(`/masters/spares/variants/${itemId}`);
  };

  const columnDefs = masterSpareVariantTableColumnConfig(handleNavigate);

  return (
    <Table
      data={data}
      columns={columnDefs}
      mobileHiddenColumns={["price", "original_price"]}
    />
  );
};
