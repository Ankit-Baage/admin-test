import React, { useCallback, useMemo, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";

import { CustomDropdown } from "../../../component/customdropdown/CustomDropdown";

import classes from "./termAndConditionsFilterPage.module.css";

import {
  selectTermsAndConditionsState,
  setTermsAndConditionsFilters,
} from "../../../store/termsAndConditions/termsAndConditionsFilterSlice";

import { categories } from "../../../customHooks/termsAndConditions/categoryTree";

export const TermAndConditionsFilterPage = () => {
  const filters = useSelector(selectTermsAndConditionsState);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  /* ---------- LOCAL FILTER STATE ---------- */

  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const { main_category_id, category_id, sub_category_id } = localFilters;

  /* ---------- MAIN CATEGORY OPTIONS ---------- */

  const mainOptions = useMemo(() => {
    return [
      { id: "", label: "Select Main Category" },
      ...categories.mainCategories.map((m) => ({
        id: m.id,
        label: m.name,
      })),
    ];
  }, []);

  /* ---------- CATEGORY OPTIONS ---------- */

  const categoryOptions = useMemo(() => {
    const filtered = main_category_id
      ? categories.categories.filter(
          (c) => c.parent_id === Number(main_category_id),
        )
      : categories.categories;

    return [
      { id: "", label: "Select Category" },
      ...filtered.map((c) => ({
        id: c.id,
        label: c.name,
      })),
    ];
  }, [main_category_id]);

  /* ---------- SUB CATEGORY OPTIONS ---------- */

  const subCategoryOptions = useMemo(() => {
    const filtered = category_id
      ? categories.subCategories.filter(
          (s) => s.parent_id === Number(category_id),
        )
      : categories.subCategories;

    return [
      { id: "", label: "Select Sub Category" },
      ...filtered.map((s) => ({
        id: s.id,
        label: s.name,
      })),
    ];
  }, [category_id]);

  /* ---------- LOCAL FILTER UPDATE ---------- */

  const updateLocalFilters = useCallback((key, value) => {
    setLocalFilters((prev) => {
      if (key === "main_category_id") {
        return {
          main_category_id: value || null,
          category_id: null,
          sub_category_id: null,
        };
      }

      if (key === "category_id") {
        return {
          ...prev,
          category_id: value || null,
          sub_category_id: null,
        };
      }

      return {
        ...prev,
        [key]: value || null,
      };
    });
  }, []);

  /* ---------- APPLY FILTERS ---------- */

  const handleFilterApply = useCallback(() => {
    const params = new URLSearchParams();
    const cleanedFilters = {};

    Object.entries(localFilters).forEach(([key, value]) => {
      if (value !== "" && value !== null && value !== undefined) {
        params.set(key, value);
        cleanedFilters[key] = value;
      }
    });

    setSearchParams(params);

    dispatch(setTermsAndConditionsFilters(cleanedFilters));
  }, [localFilters, dispatch, setSearchParams]);

  /* ---------- NAVIGATION ---------- */

  const isFilterSelected = Boolean(
    main_category_id || category_id || sub_category_id,
  );

  const handleAddTermsAndConditions = useCallback(() => {
    navigate("/terms_and_conditions/create");
  }, [navigate]);

  return (
    <div className={classes.box}>
      <div className={classes.box__head}>
        <h1 className={classes.box__content__title}>Terms & Conditions</h1>

        <button
          className={classes.box__btn}
          onClick={handleAddTermsAndConditions}
        >
          Add Terms & Conditions
        </button>
      </div>

      <div className={classes.box__filters}>
        <CustomDropdown
          id="main_category_id"
          label="Select Main Category"
          options={mainOptions}
          selectedId={main_category_id ?? ""}
          onSelection={updateLocalFilters}
        />

        <CustomDropdown
          id="category_id"
          label="Select Category"
          options={categoryOptions}
          selectedId={category_id ?? ""}
          onSelection={updateLocalFilters}
        />

        <CustomDropdown
          id="sub_category_id"
          label="Select Sub Category"
          options={subCategoryOptions}
          selectedId={sub_category_id ?? ""}
          onSelection={updateLocalFilters}
        />

        <button
          className={classes.box__applyBtn}
          onClick={handleFilterApply}
          // disabled={!isFilterSelected}
        >
          Apply
        </button>
      </div>
    </div>
  );
};
