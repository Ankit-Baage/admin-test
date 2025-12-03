import React from "react";
import { useSelector } from "react-redux";
import { Outlet, useParams } from "react-router-dom";
import { selectMasterSpareFilter } from "../../../store/master/masterSpareSlice";
import {
  selectMasterSpareList,
  useGetMasterSpareListQuery,
} from "../../../services/master/masterSpareApiSlice";
import classes from "./masterSparesPage.module.css";
import { MasterSpareTablePage } from "./masterSpareTable/MasterSpareTablePage";
import { MasterSparesFilterPage } from "./MasterSparesFilterPage";

export const MasterSparesPage = () => {
 

  return <Outlet />;
};
