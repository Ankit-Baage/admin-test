import { OrderFilterPage } from "./OrderFilterPage";
import { OrderTablePage } from "./OrderTablePage";

import classes from "./orderListPage.module.css";

export const OrderListPage = () => {
  return (
    <div className={classes.box}>
      <OrderFilterPage />
      <OrderTablePage />
    </div>
  );
};
