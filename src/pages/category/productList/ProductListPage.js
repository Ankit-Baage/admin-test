import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  selectProductList,
  useGetProductListQuery,
  useUpdateProductMutation,
} from "../../../services/productListApiSice";
import { SpareItem } from "../../../component/spares/SpareItem";
import classes from "./productListPage.module.css";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

export const ProductListPage = () => {
  const { category, inventory_id } = useParams();
  const navigate = useNavigate();

  const [cursor, setCursor] = useState(0);

  // Fetch data for current cursor
  const { data: productListAdapterState, isFetching, isError, error } = useGetProductListQuery({
    category,
    inventory_id,
    cursor,
    pagination: 1,
    filters: { status: null, search: null },
  });

  // Convert adapter state to array
  const products = productListAdapterState?.ids?.map(
    (id) => productListAdapterState.entities[id]
  ) || [];

  const [updateProduct] = useUpdateProductMutation();

  const loaderRef = useRef(null);

  // Infinite scroll
  const handleObserver = useCallback(
    (entries) => {
      const target = entries[0];
      if (target.isIntersecting && !isFetching && products.length) {
        setCursor((prev) => prev + 1);
      }
    },
    [isFetching, products.length]
  );

 const handleHotSellClick = async (item) => {
  try {
    const response = await updateProduct({
      category,
      data: { id: item.id },
    }).unwrap();

    // Show toast
    toast.success(response.message?.displayMessage || "Updated successfully!");
  } catch (err) {
    console.error("Failed to update:", err);
    toast.error(
      err?.data?.message?.displayMessage || "Failed to update product."
    );
  }
};

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "20px",
      threshold: 1.0,
    });
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [handleObserver]);

  const handleProductDetail = (id) => {
    navigate(`${id}`);
  };

  return (
    <div className={classes.box}>
      <div className={classes.box__head}>
        <h1 className={classes.box__head__title}>{`Inventory List : ${inventory_id}`}</h1>
      </div>

      <div className={classes.box__list}>
        {products.map((spareItem) => (
          <SpareItem
            key={spareItem.id}
            item={spareItem}
            onClick={handleProductDetail}
            onHotSellClick={handleHotSellClick}
          />
        ))}
      </div>

      <div ref={loaderRef} style={{ height: "50px" }} />
      {isFetching && <p>Loading more...</p>}
      {isError && <p>Error: {error?.message}</p>}
    </div>
  );
};
