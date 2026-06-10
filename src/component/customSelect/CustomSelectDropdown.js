import React, { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import classes from "./customSelectDropdown.module.css";

export const CustomSelectDropdown = ({
  options = [],
  value = "",
  onChange,
  placeholder = "Select an option",
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find(
    (opt) => String(opt.id ?? opt.value) === String(value)
  );

  const handleSelect = (option) => {
    onChange?.(option.id ?? option.value);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={classes.select} ref={dropdownRef}>
      <div
        className={`${classes.select__trigger} ${isOpen ? classes.open : ""} ${disabled ? classes.disabled : ""}`}
        onClick={() => !disabled && setIsOpen((o) => !o)}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDownIcon
          className={`${classes.icon} ${isOpen ? classes.rotate : ""}`}
        />
      </div>

      <div className={`${classes.dropdown} ${isOpen ? classes.show : ""}`}>
        {options.map((option) => {
          const optVal = option.id ?? option.value;
          const isSelected = String(optVal) === String(value);
          return (
            <div
              key={optVal}
              className={`${classes.option} ${isSelected ? classes.selected : ""}`}
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};
