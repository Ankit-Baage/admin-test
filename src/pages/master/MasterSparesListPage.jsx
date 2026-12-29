import { ListBoundary } from "../../components/ListBoundary";
import { useFilters } from "../../customHooks/useFilters";

import { useGetMasterSpareListQuery } from "../../services/master";

import classes from "./masterSparesListPage.module.css";
import { MasterSparesFilterPage } from "./MasterSparesFilterPage";
import { MasterSpareTablePage } from "./MasterSpareTablePage";

export const MasterSparesListPage = () => {
  const { filters } = useFilters("master");
  const list = useGetMasterSpareListQuery(filters);
  return (
    <div className={classes.box}>
      <MasterSparesFilterPage />
      <ListBoundary query={list}>
        <MasterSpareTablePage data={list.data} />
      </ListBoundary>
    </div>
  );
};
