import { RefundTablePage } from "./RefundTablePage";
import { RefundFilterPage } from "./RefundFilterPage";

import classes from "./refundListPage.module.css";

export const RefundListPage = () => {
  return (
    <div className={classes.box}>
      <RefundFilterPage />
      <RefundTablePage />
    </div>
  );
};
