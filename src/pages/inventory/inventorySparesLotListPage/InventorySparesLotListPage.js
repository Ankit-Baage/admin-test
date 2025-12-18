import React from "react";
import { selectInventorySpareFilterState } from "../../../store/inventory/inventorySparesSlice";
import { useSelector } from "react-redux";
import classes from "./inventorySparesLotListPage.module.css";

export const InventorySparesLotListPage = () => {
  const filters = useSelector(selectInventorySpareFilterState);
  console.log(filters?.seller_id);
  return <div>InventorySparesLotListPage-{filters?.seller_id}</div>;
};
