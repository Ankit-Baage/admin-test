import classes from "./bulkSpareLotListPage.module.css";
import { BulkSpareLotListFilterPage } from "./BulkSpareLotListFilterPage";
import { BulkSpareLotListTablePage } from "./BulkSpareLotListTablePage";

export const BulkSpareLotListPage = () => {
  return (
    <div className={classes.box}>
      <BulkSpareLotListFilterPage />
      <BulkSpareLotListTablePage />
    </div>
  );
};
