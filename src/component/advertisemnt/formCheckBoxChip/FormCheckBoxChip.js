import React from "react";
import classes from "./formCheckBoxChip.module.css";

export const FormCheckboxChips = ({
  id,
  label,
  options = [],
  register,
  watch,
  setValue,
  disabled,
  validation = {},
}) => {
  const value = watch(id);

  const handleClick = (opt) => {
    if (disabled) return;
    setValue(id, value === opt.id ? "" : opt.id, {
      shouldValidate: true,
    });
  };

  return (
    <div className={classes.container}>
      {label && <span className={classes.label}>{label}</span>}

      <div className={classes.chipsWrapper}>
        {options.map((opt) => (
          <span
            key={opt.id}
            className={`${classes.chip} ${
              value === opt.id ? classes.active : ""
            }`}
            onClick={() => handleClick(opt)}
          >
            {opt.label}
          </span>
        ))}
      </div>

      {/* ✅ RHF validation lives here */}
      <input type="hidden" {...register(id, validation)} />
    </div>
  );
};

