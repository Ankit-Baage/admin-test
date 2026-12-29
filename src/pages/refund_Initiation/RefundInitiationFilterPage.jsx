import { useFilters } from "../../customHooks/useFilters";

import { SearchInput } from "../../components/shared/SearchInput";

import { CustomDropdown } from "../../components/CustomDropdown";
import classes from "./refundInitiationFilterPage.module.css";

// IMPORTANT: IDs must be strings (URL params are strings)
const refundInitaiationStatusOptions = [
  { id: "", label: "Select Status" },
  { id: "3", label: "Refunded" },
  { id: "2", label: "Initiate Refund - OK    " },
  { id: "1", label: "Initiate Refund - Not OK" },
];

export const RefundInitiationFilterPage = () => {
  const {
    filters: { status, search },
    updateFilter,
  } = useFilters();

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <h1 className={classes.box__content__title}>Refund Initiations</h1>
      </div>
      {/* Search input */}
      <div className={classes.box__content}>
        <SearchInput
          placeholder="Search by Order Id or Transaction Id"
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
          options={refundInitaiationStatusOptions}
          selectedId={status || ""}
          onSelection={(_, value) => updateFilter("status", value)}
        />
      </div>
    </div>
  );
};
