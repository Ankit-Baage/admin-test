import { useFilters } from "../../customHooks/useFilters";

import { CustomDropdown } from "../../components/CustomDropdown";
import classes from "./cancellationFilterPage.module.css";

import { SearchInput } from "../../components/shared/SearchInput";

// IMPORTANT: IDs must be strings (URL params are strings)
const cancellationStatusOptions = [
  { id: "", label: "Select Status" },
  { id: "0", label: "Cancellation Requested" },
  { id: "1", label: "Cancelled" },
  { id: "2", label: "Cancellation Rejected" },
];

export const CancellationFilterPage = () => {
  const {
    filters: { status, search },
    updateFilter,
  } = useFilters();

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <h1 className={classes.box__content__title}>Cancellations</h1>
      </div>
      {/* Search input */}
      <div className={classes.box__content}>
        <SearchInput
          placeholder="Search by Order Id"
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
          options={cancellationStatusOptions}
          selectedId={status || ""}
          onSelection={(_, value) => updateFilter("status", value)}
        />
      </div>
    </div>
  );
};
