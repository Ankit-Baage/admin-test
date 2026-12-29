import { useFilters } from "../../customHooks/useFilters";
import { useSpreadsheetDownload, useInventoryRescan } from "../../services/fileMutations";
import { ArrowDownTrayIcon, PresentationChartBarIcon } from "@heroicons/react/24/outline";

import { CustomDropdown } from "../../components/CustomDropdown";
import classes from "./inventorySparesLotListFilterPage.module.css";

const statuses = [
  { id: "", label: "Select Status" },
  { id: "0", label: "Images Missing" },
  { id: "1", label: "Images Available" },
];

export const InventorySparesLotListFilterPage = ({
  inventoryId,
  firstImageExist,
  filters,
}) => {
  const { updateFilter } = useFilters();
  const download = useSpreadsheetDownload("invalidImages");
  const rescan = useInventoryRescan();
  const isActionDisabled = !inventoryId || firstImageExist === 2;

  return (
    <div className={classes.box}>
      <h1 className={classes.box__title}>
        Inventory Variant List: {inventoryId}
      </h1>

      <div className={classes.box__content}>
        <div className={classes.box__content__filter}>
          <CustomDropdown
            id="status"
            label="Select Status"
            options={statuses}
            selectedId={filters.status ?? ""}
            onSelection={(_, value) => updateFilter("status", value)}
          />
        </div>

        <button
          className={classes.box__btn}
          onClick={() => rescan.mutate(inventoryId)}
          disabled={rescan.isPending || isActionDisabled}
          title={isActionDisabled ? "No valid images found" : ""}
        >
          <PresentationChartBarIcon className={classes.icon} />
          {rescan.isPending ? "Rescanning..." : "Rescan"}
        </button>

        <button
          className={classes.box__btn}
          onClick={() => download.mutate(inventoryId)}
          disabled={download.isPending || isActionDisabled}
          title={isActionDisabled ? "No invalid images available" : ""}
        >
          <ArrowDownTrayIcon className={classes.icon} />
          {download.isPending ? "Downloading..." : "Download Invalid Images"}
        </button>
      </div>
    </div>
  );
};
