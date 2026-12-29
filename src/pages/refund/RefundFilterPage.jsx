import { useFilters } from "../../customHooks/useFilters";

import { SearchInput } from "../../components/shared/SearchInput";

import { CustomDropdown } from "../../components/CustomDropdown";
import classes from "./refundFilterPage.module.css";

// IMPORTANT: IDs must be strings (URL params are strings)
const refundStatusOptions = [
  { id: "", label: "Select Status" },
  { id: "0", label: "Refund Requested" },
  { id: "1", label: "Refund In Process" },
  { id: "2", label: "Refund Rejected" },
];

export const RefundFilterPage = ({ filters }) => {
  const {
    filters: { status, search },
    updateFilter,
  } = useFilters();

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <h1 className={classes.box__content__title}>Refunds</h1>
      </div>
      {/* Search input */}
      <div className={classes.box__content}>
        <SearchInput
          placeholder="Search by Order Id or Shipment Id"
          value={search}
          onSearch={(text) => updateFilter("search", text)}
          onClear={() => updateFilter("search", "")}
        />
      </div>

      {/* Status dropdown */}
      <div className={classes.box__content}>
        <CustomDropdown
          id="status"
          label="Select Status"
          options={refundStatusOptions}
          selectedId={status || ""}
          onSelection={(_, value) => updateFilter("status", value)}
        />
      </div>
    </div>
  );
};
