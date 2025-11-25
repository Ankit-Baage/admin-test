import React, { forwardRef, useEffect, useState } from "react";
import classes from "./spareSortOptions.module.css";

export const SpareSortOptions = forwardRef(
  ({ spareSortData, appliedSort = "", onChange }, ref) => {
    const [localSort, setLocalSort] = useState(() => String(appliedSort));

    // Sync local state if appliedSort changes
    useEffect(() => {
      setLocalSort(String(appliedSort));
    }, [appliedSort]);

    const handleSortChange = (sortId) => {
      setLocalSort((prev) => {
        const nextSort = prev === String(sortId) ? "" : String(sortId);

        // Notify parent
        if (onChange) {
          onChange({ sort: nextSort });
        }

        return nextSort;
      });
    };

    return (
      <div className={classes.box}>
        <div className={classes.box__content}>
          {spareSortData.filter_options.map((item) => (
            <label
              key={item.id}
              className={classes.box__content__sort__label}
              htmlFor={`sort-${item.id}`}
            >
              <input
                type="checkbox" // keep checkbox style
                id={`sort-${item.id}`}
                className={classes.box__content__sort__input}
                checked={localSort === String(item.id)}
                onChange={() => handleSortChange(item.id)}
              />
              <span className={classes.box__content__sort__checkbox}></span>
              <span className={classes.box__content__sort__title}>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    );
  }
);
