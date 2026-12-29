import classes from "./bullkSparesListPage.module.css";
import { BulkSparesFilterPage } from "./BulkSparesFilterPage";
import { BulkSparesTablePage } from "./BulkSparesTablePage";

export const BulkSparesListPage = () => {
  return (
    <div className={classes.box}>
      <BulkSparesFilterPage />
      <BulkSparesTablePage />
    </div>
  );
};
