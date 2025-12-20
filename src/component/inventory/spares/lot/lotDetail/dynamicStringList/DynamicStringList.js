import { useEffect } from "react";
import { useFieldArray } from "react-hook-form";

import classes from "./dynamicStringList.module.css";
import { TrashIcon } from "@heroicons/react/24/outline";

export const DynamicStringList = ({
  control,
  register,
  watch,
  fieldName,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: fieldName,
  });

  const values = watch(fieldName) || [];

  // Always ensure one input exists
  useEffect(() => {
    if (fields.length === 0) {
      append(""); // Append is required to create actual field entries
    }
  }, [fields, append]);

  const handleAdd = () => {
    const lastValue = values[values.length - 1];

    if (!lastValue || lastValue.trim() === "") return; // Prevent adding empty blank input

    append(""); // Add new blank row
  };

  const handleRemove = (index) => {
    if (fields.length === 1) return; // Always keep at least one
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
              <TrashIcon className={classes.deleteBtn__img} />
            </button>
          </div>
        ))}
      </div>

      {/* <button type="button" className={classes.addBtn} onClick={handleAdd}>
        Add More
      </button> */}
    </div>
  );
};
