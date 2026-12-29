import { useFilters } from "../../customHooks/useFilters";

import { CustomDropdown } from "../../components/CustomDropdown";

import classes from "./bulkSpareLotListFilterPage.module.css";

import { approvalStatuses as statuses } from "../../utils/approvalStatuses";
import { useGetBulkSpareSellerListQuery } from "../../services/bulk";

export const BulkSpareLotListFilterPage = () => {
  const { data: sellerList = [] } = useGetBulkSpareSellerListQuery();

  const { filters, updateFilter: updateFilterParams } = useFilters("seller");

  const handleSelection = (key, value) => {
    updateFilterParams(key, value);
  };

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <CustomDropdown
          id="seller_id"
          label="Select Seller"
          options={sellerList}
          selectedId={Number(filters.seller_id) || ""}
          onSelection={handleSelection}
        />
      </div>

      <div className={classes.box__content}>
        <CustomDropdown
          id="status"
          label="Select Status"
          options={statuses}
          selectedId={filters.status || ""}
          onSelection={handleSelection}
        />
      </div>
    </div>
  );
};
