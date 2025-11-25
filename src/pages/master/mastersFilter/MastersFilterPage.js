import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useSearchParams } from "react-router-dom";

import {
  selectBrandList,
  useGetBrandListQuery,
} from "../../../services/brandApiSlice";
import {
  selectModelList,
  useGetModelListQuery,
} from "../../../services/modelApiSlice";
import classes from "./mastersFilterPage.module.css";
import { CustomSelect } from "../../../component/customSelect/CustomSelect";
import {
  selectMastersCategoryFilterState,
  setFilters,
} from "../../../store/mastersCategoryFilterSlice";
import {
  selectPartNameList,
  useGetPartNameListQuery,
} from "../../../services/partNameApiSlice";
import { onOpen } from "../../../store/variantModalSlice";
import { setVariantFilters } from "../../../store/mastersVariantFilterSlice";

export const MastersFiltersPage = () => {
  const [appliedFilters, setAppliedFilters] = useState({
    identifier: null,
    brand: null,
    model: null,
    part_name: null,
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const masterCategoryState = useSelector(selectMastersCategoryFilterState);

  const { isSuccess } = useGetBrandListQuery(
    { category: masterCategoryState.category },
    { skip: !masterCategoryState.category }
  );
  const brandList = useSelector(selectBrandList);

  const { isSuccess: isModelSuccess } = useGetModelListQuery(
    { category: masterCategoryState.category },
    { skip: !masterCategoryState.category }
  );
  const modelList = useSelector(selectModelList);

  const { isSuccess: isPartNameSuccess } = useGetPartNameListQuery(
    { category: masterCategoryState.category },
    { skip: masterCategoryState.category !== "spares" }
  );
  const partNameList = useSelector(selectPartNameList);

  const handleSelection = (key, option) => {
    if (!key) return;

    setAppliedFilters((prev) => ({
      ...prev,
      [key]: option === "" ? null : option,
    }));
  };
  const handleAdd = () => {
    dispatch(setVariantFilters({ category: masterCategoryState.category }));
    dispatch(
      onOpen({
        action: "Add",
        brand: null,
        model: null,
        ram: null,
        rom: null,
        color: null,
        part_name: null,
        price: null,
        original_price: null,
      })
    );
  };

  useEffect(() => {
    const brandParam = searchParams.get("brand");
    const modelParam = searchParams.get("model");
    const part_nameParam = searchParams.get("part_name");
    const newFilters = {
      brand: brandParam || null,
      model: modelParam || null,
      part_name: part_nameParam || null,
    };
    setAppliedFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
    dispatch(setFilters(newFilters));
  }, [dispatch, searchParams]);
  console.log("filters", appliedFilters);

  const handleApply = () => {
    const newSearchParams = new URLSearchParams(searchParams.toString()); // copy existing params

    const { brand, model, part_name } = appliedFilters;

    if (brand) newSearchParams.set("brand", brand);
    else newSearchParams.delete("brand");

    if (model) newSearchParams.set("model", model);
    else newSearchParams.delete("model");

    if (part_name) newSearchParams.set("part_name", part_name);
    else newSearchParams.delete("part_name");

    setSearchParams(newSearchParams);
    dispatch(setFilters(appliedFilters));
  };

  const selects = [
    {
      id: "brand",
      label: "Brand",
      optionData: brandList,
      selectedId: masterCategoryState.brand || "",
      onSelection: (identifier, option) => {
        console.log("Brand select:", { identifier, option });
        handleSelection(identifier, option);
      },
    },
    {
      id: "model",
      label: "Model",
      selectedId: masterCategoryState.model || "",
      optionData: modelList,
      onSelection: (identifier, option) => {
        console.log("Model select:", { identifier, option });
        handleSelection(identifier, option);
      },
    },
    {
      id: "part_name",
      label: "Part name",
      selectedId: masterCategoryState.part_name || "",
      optionData: partNameList,
      onSelection: (identifier, option) => {
        console.log("part select:", { identifier, option });
        handleSelection(identifier, option);
      },
    },
  ];
  const getFilteredInputs = () => {
    const filteredInputs = selects.filter((input) => {
      if (masterCategoryState.category === "spares") {
        return true; // Show all inputs for "spares" category
      } else {
        return input.label !== "part name";
      }
    });
    return filteredInputs;
  };

  const filteredInputs = getFilteredInputs();

  return (
    <div className={classes.box}>
      {filteredInputs.map((input) => (
        <CustomSelect
          key={input.id}
          options={input.optionData}
          label={input.label}
          id={input.id}
          onSelection={input.onSelection}
          selectedId={input.selectedId}
        />
      ))}
      <button className={classes.box__btn} onClick={handleApply}>
        Apply
      </button>
      <button className={classes.box__btn__add} onClick={handleAdd}>
        Add
      </button>
    </div>
  );
};
