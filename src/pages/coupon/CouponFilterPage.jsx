import { useFilters } from "../../customHooks/useFilters";

import { Link } from "react-router";

import { SearchInput } from "../../components/shared/SearchInput";
import { CustomDropdown } from "../../components/CustomDropdown";

import classes from "./couponFilterPage.module.css";

const couponStatusOptions = [
  { id: "", label: "Select Status" },
  { id: "0", label: "Active" },
  { id: "1", label: "Inactive" },
];

export const CouponFilterPage = () => {
  const {
    filters: { status, search },
    updateFilter,
  } = useFilters();

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <h1 className={classes.box__content__title}>Coupons</h1>
      </div>
      <div className={classes.box__content}>
        <SearchInput
          placeholder="Search by Coupon Id"
          value={search || ""}
          onSearch={(text) => updateFilter("search", text)}
          onClear={() => updateFilter("search", "")}
        />
      </div>

      <div className={classes.box__content__dropdown}>
        <CustomDropdown
          id="status"
          label="Select Status"
          options={couponStatusOptions}
          selectedId={status || ""}
          onSelection={(_, value) => updateFilter("status", value)}
        />
      </div>

      <div className={classes.box__content}>
        <Link to="/coupons/create" className={classes.box__btn}>
          Create Coupon
        </Link>
      </div>
    </div>
  );
};
