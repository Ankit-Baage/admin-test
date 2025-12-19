import React, { useState, useEffect, useCallback } from "react";
import classes from "./inventorySparesLotItemDetailPage.module.css";
import { useParams } from "react-router-dom";
import {
  useGetInventorySpareLotByIdQuery,
  useUpdateInventorySpareLotMutation,
} from "../../../../../services/inventory/spares/inventorySpareLotListApiSlice";
import { LotDetailForm } from "../../../../../component/inventory/spares/lot/lotDetail/LotDetailForm";
import { SunIcon, FireIcon } from "@heroicons/react/24/solid";
import { toast } from "react-toastify";

export const InventorySparesLotItemDetailPage = () => {
  const { inventoryId, lotItemId } = useParams();

  const { data: lotItemData } = useGetInventorySpareLotByIdQuery(
    {
      inventory_id: inventoryId,
      request_id: lotItemId,
    },
    { skip: !inventoryId || !lotItemId }
  );

  const [isHotSelling, setIsHotSelling] = useState(false);
  const [updateLot] = useUpdateInventorySpareLotMutation();

  // Sync local state with API
  useEffect(() => {
    if (lotItemData) {
      setIsHotSelling(lotItemData.is_hot_selling === 1);
    }
  }, [lotItemData]);

  // Toggle hot selling and call API
  const toggleHotSelling = useCallback(async () => {
    if (!lotItemId) return;

    const newStatus = isHotSelling ? 0 : 1;

    try {
      await updateLot({
        data: {
          inventory_id: inventoryId, // Use inventoryId if API expects it
          id: lotItemId, // include id for your backend
          is_hot_selling: newStatus,
        },
      }).unwrap();

      setIsHotSelling(newStatus === 1);
      toast.success("Hot selling status updated!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update hot selling status.");
    }
  }, [isHotSelling, inventoryId, lotItemId, updateLot]);

  return (
    <div className={classes.box}>
      <div className={classes.box__head}>
        <div className={classes.box__head__content}>
          <h1 className={classes.box__head__content__title}>
            {`Inventory Id: ${inventoryId}`}
          </h1>
          <h1 className={classes.box__head__content__title}>
            {`Product Id: ${lotItemId}`}
          </h1>
        </div>

        {/* Hot Selling Toggle */}
        <div
          className={classes.hotSellingToggle}
          onClick={toggleHotSelling}
          title={isHotSelling ? "Hot Selling" : "Normal"}
        >
          <div className={`${classes.toggleTrack} ${isHotSelling ? classes.hot : classes.normal}`}>
            <div className={`${classes.toggleThumb} ${isHotSelling ? classes.right : classes.left}`}>
              {isHotSelling ? <FireIcon /> : <SunIcon />}
            </div>
          </div>
        </div>
      </div>

      <LotDetailForm initialValues={lotItemData} />
    </div>
  );
};
