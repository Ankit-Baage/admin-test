// CustomDropdown.jsx
import { useState, useRef, useEffect } from "react";
import classes from "./customDropdown.module.css";

export const CustomDropdown = ({
  id,
  label,
  options = [],
  selectedId = "",
  onSelection,
  disabled = false,
}) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(selectedId);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setValue(selectedId);
  }, [selectedId]);

  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const handleSelect = (option) => {
    setValue(option.id);
    setOpen(false);
    onSelection && onSelection(id, option.id);
  };

  return (
    <div className={classes.wrapper} ref={dropdownRef}>
      <div
        className={`${classes.dropdownBox} ${disabled ? classes.disabled : ""}`}
        onClick={() => !disabled && setOpen((p) => !p)}
      >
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
