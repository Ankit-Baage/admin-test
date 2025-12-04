import React from "react";
import { useFieldArray } from "react-hook-form";
import deleteIcon from "../../../../../assets/delete__variant.svg";
import classes from "./dynamicStringList.module.css";

export const DynamicStringList = ({
  control,
  register,
  setValue,
  fieldName,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: fieldName,
  });

  // Add new item
  const handleAdd = () => {
    // Get current values from control
    const currentValues = fields.map((_, index) => {
      return control._formValues[fieldName]?.[index] ?? "";
    });

    const lastValue = currentValues[currentValues.length - 1];
    if (!lastValue || lastValue.trim() === "") return; // prevent adding if last is empty

    append(""); // add new empty input
  };

  const handleRemove = (index) => {
    if (fields.length === 1) return; // always keep at least 1
    remove(index);
  };

  return (
    <div className={classes.wrapper}>
      <div className={classes.box}>
        {fields.map((item, index) => (
          <div className={classes.row} key={item.id}>
            <div className={classes.inputBox}>
              <input
                type="text"
                className={classes.input}
                placeholder=" "
                {...register(`${fieldName}.${index}`)}
              />
              <label className={classes.floatingLabel}>Enter text</label>
            </div>

            <button
              type="button"
              className={classes.deleteBtn}
              onClick={() => handleRemove(index)}
              disabled={fields.length === 1}
            >
              <img
                src={deleteIcon}
                alt="delete "
                className={classes.deleteBtn__img}
              />
            </button>
          </div>
        ))}
      </div>

      <button type="button" className={classes.addBtn} onClick={handleAdd}>
        Add More
      </button>
    </div>
  );
};
