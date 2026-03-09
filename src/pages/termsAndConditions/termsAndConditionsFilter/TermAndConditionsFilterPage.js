import React, { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useNavigate, useSearchParams } from "react-router-dom";

import { CustomDropdown } from "../../../component/customdropdown/CustomDropdown";
import classes from "./termAndConditionsFilterPage.module.css";
import { selectTermsAndConditionsState, setTermsAndConditionsFilters } from "../../../store/termsAndConditions/termsAndConditionsFilterSlice";

export const moduleArray = [
  { id: "", label: "Select Module" },
  { id: "home", label: "Home" },
  { id: "vrp", label: "VRP" },
  { id: "spares", label: "Spares" },
  { id: "open_box", label: "Open Box" },
  { id: "new_phone", label: "New Phone" },
];

export const pageArray = [
  { id: "", label: "Select Page" },
  { id: "landing", label: "Landing" },
  { id: "listing", label: "Listing" },
  { id: "detail", label: "Detail" },
];

export const TermAndConditionsFilterPage = () => {
   const filters = useSelector(selectTermsAndConditionsState);
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const subCategoryParam = searchParams.get("subcategory");

    dispatch(
      setTermsAndConditionsFilters({
        category: categoryParam || null,
        subCategory: subCategoryParam || null,
      })
    );
  }, [searchParams, dispatch]);

  const updateFilterParams = (key, value) => {
    const newSearchParams = new URLSearchParams(searchParams);
    if (value) newSearchParams.set(key, value);
    else newSearchParams.delete(key);
    setSearchParams(newSearchParams);
  };

  const handleSelection = (identifier, selectedOptionId) => {
    updateFilterParams(identifier, selectedOptionId);
  };
  const handleAddTermsAndConditions = useCallback(() => {
    // console.log(rowData)
    navigate("/terms_and_conditions/create");
  }, [navigate]);

  return (
    <div className={classes.box}>
      <div className={classes.box__content}>
        <h1 className={classes.box__content__title}>Terms & Conditions</h1>
      </div>
      <div className={classes.box__content}>
        <CustomDropdown
          id="category"
          label="Select Module"
          options={moduleArray}
          selectedId={filters.category || ""}
          onSelection={handleSelection}
        />
      </div>
      <div className={classes.box__content}>
        <CustomDropdown
          id="page"
          label="Select Page"
          options={pageArray}
          selectedId={filters.page || ""}
          onSelection={handleSelection}
        />
      </div>

      <button className={classes.box__btn} onClick={handleAddTermsAndConditions}>
       Add Terms & Conditions
      </button>
    </div>
  );
};
