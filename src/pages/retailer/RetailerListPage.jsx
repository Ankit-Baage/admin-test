import { RetailersFilterPage } from "./RetailerFilterPage";
import { RetailerTablePage } from "./RetailerTablePage";

import classes from "./retailerListPage.module.css";

export const RetailerListPage = () => {
  return (
    <div className={classes.box}>
      <RetailersFilterPage />
      <RetailerTablePage />
    </div>
  );
};
