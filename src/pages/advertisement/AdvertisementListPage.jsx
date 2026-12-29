import classes from "./advertisementPage.module.css";
import { AdvertisementFilterPage } from "./AdvertisementFilterPage";
import { AdvertisementTablePage } from "./AdvertisementTablePage";

export const AdvertisementListPage = () => {
  return (
    <div className={classes.box}>
      <AdvertisementFilterPage />
      <AdvertisementTablePage />
    </div>
  );
};
