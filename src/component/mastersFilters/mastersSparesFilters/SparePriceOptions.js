import React, { useEffect, useState, forwardRef } from "react";
import MultiRangeSlider from "multi-range-slider-react";
import classes from "./sparePriceOptions.module.css";

export const SparePriceOptions = forwardRef(
  ({ sparePriceFilter, appliedPrice = {}, onChange }, ref) => {
    const extremeMin = sparePriceFilter?.filter_options?.[0]?.start ?? 0;
    const extremeMax = sparePriceFilter?.filter_options?.[0]?.end ?? 10000;

    const [localMin, setLocalMin] = useState(appliedPrice?.min ?? extremeMin);
    const [localMax, setLocalMax] = useState(appliedPrice?.max ?? extremeMax);

    // Sync local state with applied props
    useEffect(() => {
      setLocalMin(appliedPrice?.min ?? extremeMin);
      setLocalMax(appliedPrice?.max ?? extremeMax);
    }, [extremeMin, extremeMax, appliedPrice?.min, appliedPrice?.max]);

    // ✅ Call onChange directly when slider changes
    const handleSliderChange = (e) => {
      setLocalMin(e.minValue);
      setLocalMax(e.maxValue);
      if (onChange) {
        const isDefaultRange = e.minValue === extremeMin && e.maxValue === extremeMax;
        onChange({
          start: isDefaultRange ? null : e.minValue,
          end: isDefaultRange ? null : e.maxValue,
        });
      }
    };

    const handleManualChange = (type, value) => {
      const val = Number(value);
      let newMin = localMin,
        newMax = localMax;
      if (type === "min") newMin = Math.min(val, localMax);
      else newMax = Math.max(val, localMin);

      setLocalMin(newMin);
      setLocalMax(newMax);

      if (onChange) {
        const isDefaultRange = newMin === extremeMin && newMax === extremeMax;
        onChange({
          start: isDefaultRange ? null : newMin,
          end: isDefaultRange ? null : newMax,
        });
      }
    };

    return (
      <div className={classes.box}>
        <div className={classes.box__content}>
          <MultiRangeSlider
            min={extremeMin}
            max={extremeMax}
            minValue={localMin}
            maxValue={localMax}
            onChange={handleSliderChange}
            canMinMaxValueSame={false}
            label={true}
            ruler={false}
            style={{
              width: "100%",
              border: "none",
              boxShadow: "none",
              padding: "6px 5px 6px 12px",
              color: "#2F3567",
              fontWeight: "600",
            }}
            barLeftColor="#C6C6C6"
            barInnerColor="#FF6F3F"
            barRightColor="#C6C6C6"
            thumbLeftColor="#C6C6C6"
            thumbRightColor="#C6C6C6"
          />
        </div>

        <div className={classes.box__content__info}>
          <label htmlFor="minValue" className={classes.box__content__info__label}>
            Min:
            <input
              id="minValue"
              type="number"
              value={localMin}
              min={extremeMin}
              max={localMax}
              onChange={(e) => handleManualChange("min", e.target.value)}
              className={classes.box__content__info__input}
            />
          </label>

          <span className={classes.box__content__info__to}>to</span>

          <label htmlFor="maxValue" className={classes.box__content__info__label}>
            Max:
            <input
              id="maxValue"
              type="number"
              value={localMax}
              min={localMin}
              max={extremeMax}
              onChange={(e) => handleManualChange("max", e.target.value)}
              className={classes.box__content__info__input}
            />
          </label>
        </div>
      </div>
    );
  }
);
