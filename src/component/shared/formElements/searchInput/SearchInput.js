import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import classes from "./searchInput.module.css";

export const SearchInput = ({
  placeholder = "Text search",
  value,
  onChange,
  onSearch,
  onClear,
  register,
  searchTextFrmStore,
  disabled = false,
}) => {
  const rhf = useForm();
  const isUsingRHF = !!register;

  const [searched, setSearched] = useState(false);

  // Sync external/store value
  useEffect(() => {
    if (isUsingRHF && searchTextFrmStore !== undefined) {
      rhf.setValue("search", searchTextFrmStore);
      setSearched(!!searchTextFrmStore);
    }
  }, [searchTextFrmStore, isUsingRHF, rhf]);

  const getValue = () =>
    isUsingRHF ? rhf.getValues("search") : value || "";

  const handleSearch = (e) => {
    e.preventDefault();
    const text = getValue();
    console.log(text);
    onSearch?.(text);
    setSearched(!!text);
  };

  const handleClear = () => {
    if (isUsingRHF) {
      rhf.setValue("search", "");
    } else {
      onChange?.("");
    }
    onClear?.();
    setSearched(false);
  };

  return (
    <form onSubmit={handleSearch} className={classes.wrapper}>
      <input
        type="text"
        placeholder={placeholder}
        disabled={disabled}
        className={classes.input}
        {...(isUsingRHF ? register("search") : {})}
        value={isUsingRHF ? undefined : value}
        onChange={
          isUsingRHF
            ? undefined
            : (e) => onChange?.(e.target.value)
        }
      />

      <button
        type={searched ? "button" : "submit"}
        className={classes.iconBtn}
        onClick={searched ? handleClear : undefined}
      >
        {searched ? (
          <XMarkIcon className={classes.icon} />
        ) : (
          <MagnifyingGlassIcon className={classes.icon} />
        )}
      </button>
    </form>
  );
};
