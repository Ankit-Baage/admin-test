import React from "react";
import { useFieldArray } from "react-hook-form";
import deleteIcon from "../../../../../assets/delete__variant.svg";
import classes from "./dynamicKeyValueList.module.css";

export const DynamicKeyValueList = ({
  control,
  register,
  watch,
  setValue,
  fieldName,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: fieldName,
  });

  const values = watch(fieldName);

  const handleAdd = () => {
    const last = values[values.length - 1];
    if (!last.name.trim() || !last.value.trim()) return; // prevent adding if last row is empty
    append({ name: "", value: "" });
  };

  const handleRemove = (index) => {
    if (fields.length === 1) return; // always keep at least one row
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
                {...register(`${fieldName}.${index}.name`)}
              />
              <label className={classes.floatingLabel}>Name</label>
            </div>

            <div className={classes.inputBox}>
              <input
                type="text"
                className={classes.input}
                placeholder=" "
                {...register(`${fieldName}.${index}.value`)}
              />
              <label className={classes.floatingLabel}>Value</label>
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
