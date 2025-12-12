import React, { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { advertisementTableColumnsConfig } from "./advertisementTableColumnDef";
import { Table } from "../../../component/table/Table";
import {
  onOpen,
  setIsOpen,
} from "../../../store/advertisementActionModalSlice";
import { openMedia } from "../../../store/mediaPreviewSlice";
import { openModal } from "../../../store/modalSlice";
import { useNavigate } from "react-router-dom";

export const AdvertisementTablePage = ({ data, moduleList, pageList }) => {
  const [columnDefs, setColumnDefs] = useState([]);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleNavigateToDetail = useCallback(
    (rowData) => {
      navigate(`${rowData.id}`);
    },

    [navigate]
  );

  useEffect(() => {
    setColumnDefs(
      advertisementTableColumnsConfig["advertisement"](handleNavigateToDetail)
    );
  }, [handleNavigateToDetail]);

  return <Table data={data} columns={columnDefs} />;
};
