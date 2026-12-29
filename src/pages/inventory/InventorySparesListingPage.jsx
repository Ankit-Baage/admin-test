import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";

import { InventorySparesFilterPage } from "./InventorySparesFilterPage";
import { InventorySparesTablePage } from "./InventorySparesTablePage";

import { useGetInventorySparesListQuery } from "../../services/inventory";
import classes from "./inventorySparesListingPage.module.css";

export const InventorySparesListingPage = () => {
  const { filters } = useFilters("seller");
  const list = useGetInventorySparesListQuery(filters);
  return (
    <div className={classes.box}>
      <InventorySparesFilterPage filters={filters} />
      <ListBoundary query={list}>
        <InventorySparesTablePage data={list.data} />
      </ListBoundary>
    </div>
  );
};
