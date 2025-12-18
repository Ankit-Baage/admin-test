import React from "react";
import classes from "./formTextarea.module.css";

export const FormTextarea = ({
  id,
  label,
  rows = 4,
  register,
  validation = {},
  disabled = false,
}) => {
  return (
    <div className={classes.wrapper}>
      <div className={classes.inputBox}>
        <textarea
          id={id}
          rows={rows}
          disabled={disabled}
          className={`${classes.textarea} ${
            disabled ? classes.disabled : ""
          }`}
          {...(register ? register(id, validation) : {})}
          placeholder=" "
        />
        <label htmlFor={id} className={classes.floatingLabel}>
          {label}
        </label>
      </div>
    </div>
  );
};
