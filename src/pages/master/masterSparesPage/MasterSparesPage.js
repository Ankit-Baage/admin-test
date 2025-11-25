import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { selectMasterSpareFilter } from "../../../store/master/masterSpareSlice";
import {
  selectMasterSpareList,
  useGetMasterSpareListQuery,
} from "../../../services/master/masterSpareApiSlice";
import classes from "./masterSparesPage.module.css";
import { MasterSpareTablePage } from "./masterSpareTable/MasterSpareTablePage";
import { MasterSparesFilterPage } from "./MasterSparesFilterPage";

export const MasterSparesPage = () => {
  const { brand, model, spare } = useSelector(selectMasterSpareFilter);
  const { isLoading, isSuccess, error } = useGetMasterSpareListQuery({
    brand,
    model,
    spare,
  });

  const tableData = useSelector(selectMasterSpareList);

  return (
    <div className={classes.box}>
      <MasterSparesFilterPage />
      <MasterSpareTablePage data={tableData} />
    </div>
  );
};
