import { CouponFilterPage } from "./CouponFilterPage";
import { CouponTablePage } from "./CouponTablePage";

import classes from "./couponListPage.module.css";

export const CouponListPage = () => {
  return (
    <div className={classes.box}>
      <CouponFilterPage />
      <CouponTablePage />
    </div>
  );
};
