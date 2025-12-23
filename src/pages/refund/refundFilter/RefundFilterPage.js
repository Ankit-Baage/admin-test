import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearRefundSearchFilter, setRefundSearchFilter, setRefundStatusFilter } from "../../../store/refundFilterSlice";

import {SearchInput} from "../../../component/shared/formElements/searchInput/SearchInput";




import { CustomDropdown } from "../../../component/customdropdown/CustomDropdown";
import classes from "./refundFilterPage.module.css";

// IMPORTANT: IDs must be strings (URL params are strings)
const refundStatusOptions = [
  { id: "", label: "Select Status" },
  { id: "1", label: "Approved" },
  { id: "2", label: "Rejected" },
];

export const RefundFilterPage = ({ filters }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();

  // 🔹 Sync URL → Redux
  useEffect(() => {
    const statusParam = searchParams.get("status");
    const searchParam = searchParams.get("search");

    if (filters.status !== statusParam) {
      dispatch(setRefundStatusFilter(statusParam));
    }

    if (filters.search !== searchParam) {
      dispatch(setRefundSearchFilter(searchParam));
    }
  }, [dispatch, searchParams, filters.status, filters.search]);

  // 🔹 Status dropdown handler
  const handleSelection = (key, value) => {
    const newSearchParams = new URLSearchParams(searchParams);

    if (value) {
      newSearchParams.set("status", value);
      dispatch(setRefundStatusFilter(value));
    } else {
      newSearchParams.delete("status");
      dispatch(setRefundStatusFilter(null));
    }

    setSearchParams(newSearchParams);
  };

  // 🔹 Search handler
  const handleSearch = (searchText) => {
    const newSearchParams = new URLSearchParams(searchParams);

    if (searchText) {
      newSearchParams.set("search", searchText);
      dispatch(setRefundSearchFilter(searchText));
    } else {
      newSearchParams.delete("search");
      dispatch(clearRefundSearchFilter());
    }

    setSearchParams(newSearchParams);
  };

  // 🔹 Clear search (❌ icon)
  const handleClearText = () => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete("search");
    setSearchParams(newSearchParams);

    dispatch(clearRefundSearchFilter());
  };

  return (
    <div className={classes.box}>
      {/* Search input */}
      <div className={classes.box__content}>
        <SearchInput
          placeholder="Search by Order Id or Transaction Id"
          onSearch={handleSearch}
          searchTextFrmStore={filters.search}
          searchFilter={filters.search != null}
          onClear={handleClearText}
        />
      </div>

      {/* Status dropdown */}
      <div className={classes.box__content}>
        <CustomDropdown
          id="status"
          label="Select Status"
          options={refundStatusOptions}
          selectedId={filters.status || ""}
          onSelection={handleSelection}
        />
      </div>
    </div>
  );
};
