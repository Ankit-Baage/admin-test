// OrderDetailPage.js
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { useGetOrderByIdQuery } from "../../../../services/order/orderApiSlice";
import { useUpdateOrderMutation } from "../../../../services/order/orderMutationApiSlice";

import { CategoryPageSkeleton } from "../../../../component/skeleton/CategoryPageSkeleton";
import classes from "./orderDetailPage.module.css";
import { OrderDetailForm } from "../../../../component/order/orderDetail/OrderDetailForm";

export const OrderDetailPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const {
    data: orderDetail,
    isLoading,
    isError,
    isSuccess,
  } = useGetOrderByIdQuery(orderId);

  const [updateOrder, { isLoading: isUpdating }] = useUpdateOrderMutation();

  const handleUpdate = async (payload) => {
    try {
      await updateOrder({ id: orderId, patchData: payload }).unwrap();

      toast.success("Order updated successfully");
      navigate("/orders");
    } catch (err) {
      toast.error(
        err?.data?.message?.displayMessage ||
          err?.error ||
          "Failed to update order"
      );
    }
  };

  return isSuccess ? (
    <div className={classes.wrapper}>
      <h2
        className={classes.pageTitle}
      >{`Order ID: ${orderDetail.order_id}`}</h2>
      <OrderDetailForm
        initialValues={orderDetail}
        onSubmit={handleUpdate}
        isSubmitting={isUpdating}
      />
    </div>
  ) : (
    <CategoryPageSkeleton />
  );
};
