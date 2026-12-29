import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";

import { useParams } from "react-router";

import classes from "./inventorySparesLotListPage.module.css";

import { InventorySparesLotListFilterPage } from "./InventorySparesLotListFilterPage";
import { InventorySparesLotListTablePage } from "./InventorySparesLotListTablePage";

import { useGetInventorySpareLotListQuery } from "../../services/inventory";

export const InventorySparesLotListPage = () => {
  const { inventoryId } = useParams();
  const { filters } = useFilters();
  const list = useGetInventorySpareLotListQuery({
    inventory_id: inventoryId,
    filters,
  });
  return (
    <div className={classes.box}>
      <InventorySparesLotListFilterPage
        inventoryId={inventoryId}
        firstImageExist={list.data?.[0]?.image_exist}
        filters={filters}
      />
      <ListBoundary query={list}>
        <InventorySparesLotListTablePage
          data={list.data}
          inventoryId={inventoryId}
        />
      </ListBoundary>
    </div>
  );
};
