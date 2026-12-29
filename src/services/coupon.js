import { createList, createQuery, createMutation } from "./query";

import { dateFormatter } from "../utils/dateFormatter";

export const useGetCouponsListQuery = createList(
  "coupon",
  "getCouponsList",
  "coupons",
  (responseData) => {
    const coupons =
      responseData.data?.map((coupon) => ({
        ...coupon,

        start_date:
          coupon.start_date !== null && coupon.start_date !== undefined
            ? dateFormatter(coupon.start_date)
            : "N/A",

        end_date:
          coupon.end_date !== null && coupon.end_date !== undefined
            ? dateFormatter(coupon.end_date)
            : "N/A",
      })) ?? [];

    return coupons;
  },
);

export const useGetCouponByIdQuery = createQuery(
  "coupon",
  "getCouponById",
  (id) => `coupons/${id}`,
  (res) => {
    const coupon = res.data;

    return {
      ...coupon,
      start_date:
        coupon.start_date !== null && coupon.start_date !== undefined
          ? dateFormatter(coupon.start_date)
          : "N/A",
      end_date:
        coupon.end_date !== null && coupon.end_date !== undefined
          ? dateFormatter(coupon.end_date)
          : "N/A",
    };
  },
);

export const useCreateCouponMutation = createMutation(
  "coupon",
  (newCoupon) => ({
    url: "coupons",
    method: "POST",
    body: newCoupon,
  }),
);

export const useUpdateCouponMutation = createMutation(
  "coupon",
  ({ id, ...data }) => ({
    url: `coupons/${id}`,
    method: "PUT",
    body: {
      id, // ✅ explicitly included
      ...data,
    },
  }),
);

export const useDeleteCouponMutation = createMutation("coupon", (id) => ({
  url: `coupons/${id}`,
  method: "DELETE",
}));
