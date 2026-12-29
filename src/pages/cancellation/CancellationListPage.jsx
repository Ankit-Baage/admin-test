import { CancellationTablePage } from "./cancellationTablePage";
import { CancellationFilterPage } from "./CancellationFilterPage";

import classes from "./cancellationListPage.module.css";

export const CancellationListPage = () => {
  return (
    <div className={classes.box}>
      <CancellationFilterPage />
      <CancellationTablePage />
    </div>
  );
};
