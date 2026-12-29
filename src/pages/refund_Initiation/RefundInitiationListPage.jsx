import { RefundInitiationFilterPage } from "./RefundInitiationFilterPage";
import { RefundInitiationTablePage } from "./RefundInitiationTablePage";
import classes from "./refundInitiationListPage.module.css";

export const RefundInitiationListPage = () => {
  return (
    <div className={classes.box}>
      <RefundInitiationFilterPage />
      <RefundInitiationTablePage />
    </div>
  );
};
