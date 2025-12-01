import React from "react";
import { useSelector } from "react-redux";

import classes from "./retailerListPage.module.css";
import { selectRetailerState } from "../../../store/retailerFilterSlice";
import { selectRetailers, useGetRetailersListQuery } from "../../../services/retailersApiSlice";
import { RetailersFilterPage } from "../retailerFilter/RetailerFilterPage";
import { RetailerTablePage } from "../retailerTable/RetailerTablePage";
import { CategoryPageSkeleton } from "../../../component/skeleton/CategoryPageSkeleton";

export const RetailerListPage = () => {
  const appliedFilters = useSelector(selectRetailerState);
  const { data, isSuccess } = useGetRetailersListQuery(appliedFilters);

  const tableData = useSelector(selectRetailers);

  return isSuccess ? (
    <div className={classes.box}>
      <RetailersFilterPage filters={appliedFilters} />
      <RetailerTablePage data={tableData} />
    </div>
  ) : (
    <CategoryPageSkeleton />
  );
};
