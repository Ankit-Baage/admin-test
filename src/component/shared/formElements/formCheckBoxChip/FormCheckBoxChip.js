import classes from "./formCheckBoxChip.module.css";
import { ExclamationCircleIcon } from "@heroicons/react/24/solid";

export const FormCheckboxChips = ({
  id,
  label,
  options = [],
  register,
  watch,
  setValue,
  value: standaloneValue,
  onChange,
  disabled,
  validation = {},
  error,
  required = false,
}) => {
  const value = watch ? watch(id) : standaloneValue;

  const handleClick = (opt) => {
    if (disabled) return;

    if (watch && setValue) {
      setValue(id, value === opt.id ? "" : opt.id, { shouldValidate: true });
    } else if (onChange) {
      onChange(value === opt.id ? "" : opt.id);
    }
  };

  // Container state
  const containerState = error ? classes.error : value ? classes.selected : "";

  // Label state
  const labelState = error
    ? classes.labelError
    : value
    ? classes.labelSelected
    : "";

  return (
    <div
      className={`${classes.container} ${containerState} ${
        disabled ? classes.disabled : ""
      }`}
    >
      {label && (
        <span className={`${classes.label} ${labelState}`}>
          {label}
          {required && <span className={classes.asterisk}>*</span>}
        </span>
      )}

      <div className={classes.chipsWrapper}>
        {options.map((opt) => (
          <span
            key={opt.id}
            className={`
    ${classes.chip}
    ${value === opt.id ? classes.active : ""}
    ${disabled ? classes.disabled : ""}
  `}
            onClick={() => handleClick(opt)}
          >
            {opt.label}
          </span>
        ))}
      </div>

      {register && <input type="hidden" {...register(id, validation)} />}

      {/* Error icon */}
      {error && typeof error === "string" && (
        <div className={classes.errorIcon} title={error}>
          <ExclamationCircleIcon className={classes.icon} />
        </div>
      )}
    </div>
  );
};
