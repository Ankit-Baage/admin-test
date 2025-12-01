import React, { useState, useRef, useEffect } from "react";
import classes from "./formSelect.module.css";

export const FormSelect = ({ id, label, options = [], register, disabled }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const dropdownRef = useRef();

  // close when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const selectOption = (opt) => {
    setSelected(opt.label);
    setOpen(false);
  };

  return (
    <div className={classes.container}>
      <label className={classes.label}>{label}</label>

      <div
        ref={dropdownRef}
        className={`${classes.selectBox} ${open ? classes.open : ""} ${
          disabled ? classes.disabled : ""
        }`}
        onClick={() => !disabled && setOpen((prev) => !prev)}
      >
        <span className={classes.selectedText}>{selected || "Select"}</span>

        <span className={classes.arrow}></span>

        <input
          type="hidden"
          {...register(id)}
          value={options.find((o) => o.label === selected)?.id || ""}
        />
      </div>

      {open && (
        <div className={classes.dropdown}>
          {options.map((opt) => (
            <div
              key={opt.id}
              className={classes.option}
              onClick={() => selectOption(opt)}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
