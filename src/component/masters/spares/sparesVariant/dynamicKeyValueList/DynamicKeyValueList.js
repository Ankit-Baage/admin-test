import React, { useEffect, useMemo } from "react";
import { useFieldArray } from "react-hook-form";
import deleteIcon from "../../../../../assets/delete__variant.svg";
import classes from "./dynamicKeyValueList.module.css";

export const DynamicKeyValueList = ({
  control,
  register,
  watch,
  setValue,
  fieldName,
  customClass,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: fieldName,
  });

  const values = useMemo(() => watch(fieldName) || [], [fieldName, watch]);

  // 🔥 ALWAYS ensure at least 1 row exists
  useEffect(() => {
    if (!values || values.length === 0) {
      setValue(fieldName, [{ name: "", value: "" }]);
    }
  }, [values, fieldName, setValue]);

  const handleAdd = () => {
    const last = values[values.length - 1];

    if (!last?.name?.trim() || !last?.value?.trim()) return;

    append({ name: "", value: "" });
  };

  const handleRemove = (index) => {
    if (fields.length === 1) return;
    remove(index);
  };

  return (
    <div className={classes.wrapper}>
      <div className={classes.box}>
        {fields.map((item, index) => (
          <div
            className={`${classes.row} ${customClass || ""}`}
            key={item.id}
          >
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
