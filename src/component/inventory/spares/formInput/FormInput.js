import React from "react";
import classes from "./formInput.module.css";
import { ExclamationCircleIcon } from "@heroicons/react/24/solid"; // optional icon library

export const FormInput = ({
  id,
  label,
  type = "text",
  register,
  validation = {},
  disabled = false,
  value,
  onChange,
  error,
  required = false,
}) => {
  const inputClass = `${classes.input} ${disabled ? classes.disabled : ""} ${error ? classes.error : ""}`;

  return (
    <div className={classes.wrapper}>
      <div className={classes.inputBox}>
        <input
          id={id}
          type={type}
          disabled={disabled}
          className={inputClass}
          {...(register ? register(id, validation) : {})}
          value={register ? undefined : value}
          onChange={register ? undefined : onChange}
          placeholder=" "
        />
        <label htmlFor={id} className={classes.floatingLabel}>
          {label}
          {required && <span className={classes.asterisk}>*</span>}
        </label>

        {error && (
          <div className={classes.errorIcon} title={error}>
            <ExclamationCircleIcon className={classes.icon} />
          </div>
        )}
      </div>
    </div>
  );
};
