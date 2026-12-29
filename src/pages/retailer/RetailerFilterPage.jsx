import { useFilters } from "../../customHooks/useFilters";

import { CustomDropdown } from "../../components/CustomDropdown";

import classes from "./retailerFilterPage.module.css";
import { SearchInput } from "../../components/shared/SearchInput";

const statusData = [
  { id: "", label: "Select Status" },
  { id: "1", label: "Incomplete" },
  { id: "2", label: "Pending for verification" },
  { id: "3", label: "Verified" },
  { id: "4", label: "Rejected" },
];

export const RetailersFilterPage = () => {
  const {
    filters: { status, search },
    updateFilter,
  } = useFilters();

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <h1 className={classes.box__content__title}>Retailers</h1>
      </div>
      {/* Search Input */}
      <div className={classes.box__content}>
        <SearchInput
          placeholder="Search by name or phone number"
          value={search}
          onSearch={(text) => updateFilter("search", text)}
          onClear={() => updateFilter("search", "")}
        />
      </div>

      {/* Custom Select Dropdown */}
      <div className={classes.box__content}>
        {/* <CustomSelect
          name="status"
          label="Select All"
          options={optionData}
          onSelection={handleSelection}
          selectedId={filters.status || ""}
        /> */}
        <CustomDropdown
          id="status"
          label="Select Status"
          options={statusData}
          selectedId={status || ""}
          onSelection={(_, value) => updateFilter("status", value)}
        />
      </div>
    </div>
  );
};
