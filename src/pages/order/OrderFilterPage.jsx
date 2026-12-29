import { useFilters } from "../../customHooks/useFilters";

import { CustomDropdown } from "../../components/CustomDropdown";
import { SearchInput } from "../../components/shared/SearchInput";
import classes from "./orderFilterPage.module.css";

const approvalStatusArray = [
  { id: "", label: "Approval Status" },
  { id: "0", label: "Pending" },
  { id: "1", label: "Approved" },
  { id: "2", label: "Rejected" },
];

export const OrderFilterPage = () => {
  const {
    filters: { status, search },
    updateFilter,
  } = useFilters();

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <h1 className={classes.box__content__title}>Orders</h1>
      </div>
      <div className={classes.box__content}>
        <SearchInput
          placeholder="Search by Order Id or Transaction Id"
          value={search}
          onSearch={(text) => updateFilter("search", text)}
          onClear={() => updateFilter("search", "")}
        />
      </div>

      <div className={classes.box__content}>
        <CustomDropdown
          id="status"
          label="Approval Status"
          options={approvalStatusArray}
          selectedId={status ?? ""}
          onSelection={(_, value) => updateFilter("status", value)}
        />
      </div>
    </div>
  );
};
