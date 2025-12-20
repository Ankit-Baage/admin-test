// AdvertisementFormDropdown.jsx
import { useState, useRef, useEffect } from "react";
import classes from "./advertisementFormDropdown.module.css";

export const AdvertisementFormDropdown = ({
  id,
  label,
  options = [],
  register,
  setValue,
  watch,
  disabled = false,
  validation={}
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const value = watch(id); // RHF controls the value

  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const handleSelect = (option) => {
    setValue(id, option.id, { shouldValidate: true });
    setOpen(false);
  };

  return (
    <div className={classes.wrapper} ref={dropdownRef}>
      <div
        className={`${classes.dropdownBox} ${disabled ? classes.disabled : ""}`}
        onClick={() => !disabled && setOpen((p) => !p)}
      >
        {/* Hidden input used by RHF */}
        <input type="hidden" {...register(id, validation)} />

        <div className={classes.displayText}>
          {value ? options.find((o) => o.id === value)?.label : ""}
        </div>

        <label
          className={`${classes.floatingLabel} ${
            value || open ? classes.labelActive : ""
          }`}
        >
          {label}
        </label>

        <span className={classes.arrow}>{open ? "▲" : "▼"}</span>
      </div>

      {open && !disabled && (
        <ul className={classes.optionsList}>
          {options.map((option) => (
            <li
              key={option.id}
              className={`${classes.option} ${
                option.id === value ? classes.selectedOption : ""
              }`}
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
