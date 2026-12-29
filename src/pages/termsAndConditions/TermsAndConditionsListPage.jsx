import { TermsAndConditionsTablePage } from "./TermsAndConditionsTablePage";
import { TermAndConditionsFilterPage } from "./TermAndConditionsFilterPage";
import classes from "./termsAndConditionsListPage.module.css";

export const TermsAndConditionsListPage = () => {
  return (
    <div className={classes.box}>
      <TermAndConditionsFilterPage />
      <TermsAndConditionsTablePage />
    </div>
  );
};
