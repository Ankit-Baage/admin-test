import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { flushSync } from "react-dom";
import { LoginPage } from "./pages/auth/LogInPage";
import { ErrorPage } from "./pages/error/ErrorPage";
import { RootLayout, checkAuthLoader } from "./pages/RootLayout";
import { BlogsOutlet } from "./pages/blogs/BlogsOutlet";

function page(load) {
  return lazy(async () => ({ default: await load() }));
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    loader: checkAuthLoader,
    children: [
      {
        path: "/",
        Component: page(
          async () => (await import("./pages/dashboard/DashBoardPage")).DashBoardPage,
        ),
        children: [
          {
            index: true,
            Component: page(
              async () => (await import("./pages/homePage/HomePage")).HomePage,
            ),
          },

          {
            path: "advertisement",
            children: [
              {
                index: true,
                Component: page(
                  async () => (await import("./pages/advertisement/AdvertisementListPage")).AdvertisementListPage,
                ),
              },
              {
                path: ":advertisementId",
                Component: page(
                  async () => (await import("./pages/advertisement/AdvertisementDetailPage")).AdvertisementDetailPage,
                ),
              },
              {
                path: "create",
                Component: page(
                  async () => (await import("./pages/advertisement/CreateAdvertisementPage")).CreateAdvertisementPage,
                ),
              },
            ],
          },
          {
            path: "terms_and_conditions",
            children: [
              {
                index: true,
                Component: page(
                  async () => (await import("./pages/termsAndConditions/TermsAndConditionsListPage")).TermsAndConditionsListPage,
                ),
              },
              {
                path: ":termsAndConditionsId",
                Component: page(
                  async () => (await import("./pages/termsAndConditions/TermsAndConditionsDetailPage")).TermsAndConditionsDetailPage,
                ),
              },
              {
                path: "create",
                Component: page(
                  async () => (await import("./pages/termsAndConditions/CreateTermsAndConditionsPage")).CreateTermsAndConditionsPage,
                ),
              },
            ],
          },
          {
            path: "blogs",
            element: <BlogsOutlet />,
            children: [
              {
                index: true,
                Component: page(
                  async () => (await import("./pages/blogs/BlogsListPage")).BlogsListPage,
                ),
              },
              {
                path: ":blogId",
                Component: page(
                  async () => (await import("./pages/blogs/BlogDetailPage")).BlogDetailPage,
                ),
              },
              {
                path: ":blogId/preview",
                Component: page(
                  async () => (await import("./pages/blogs/BlogPreviewPage")).BlogPreviewPage,
                ),
              },
              {
                path: "add",
                Component: page(
                  async () => (await import("./pages/blogs/BlogAddFormPage")).BlogAddFormPage,
                ),
              },
              {
                path: "add/preview",
                Component: page(
                  async () => (await import("./pages/blogs/BlogPreviewPage")).BlogPreviewPage,
                ),
              },
            ],
          },

          {
            path: "coupons",
            children: [
              {
                index: true,
                Component: page(
                  async () => (await import("./pages/coupon/CouponListPage")).CouponListPage,
                ),
              },
              {
                path: ":couponId",
                Component: page(
                  async () => (await import("./pages/coupon/CouponDetailPage")).CouponDetailPage,
                ),
              },
              {
                path: "create",
                Component: page(
                  async () => (await import("./pages/coupon/CreateCouponFormPage")).CreateCouponFormPage,
                ),
              },
            ],
          },

          {
            path: "masters",
            children: [
              {
                path: "spares",
                children: [
                  {
                    index: true,
                    Component: page(
                      async () => (await import("./pages/master/MasterSparesListPage")).MasterSparesListPage,
                    ),
                  },
                  {
                    path: "add",
                    Component: page(
                      async () => (await import("./pages/master/MasterSpareForm")).MasterSpareform,
                    ),
                  },
                  {
                    path: "variants",
                    Component: page(
                      async () => (await import("./pages/master/MasterSparesVariantPage")).MasterSparesVariantPage,
                    ),
                  },
                  {
                    path: "variants/add",
                    Component: page(
                      async () => (await import("./pages/master/MasterSparesVariantDetailPage")).MasterSparesVariantDetailPage,
                    ),
                  },
                  {
                    path: "variants/:id",
                    Component: page(
                      async () => (await import("./pages/master/MasterSparesVariantDetailPage")).MasterSparesVariantDetailPage,
                    ),
                  },
                ],
              },
            ],
          },

          {
            path: "inventory",
            children: [
              {
                path: "spares",
                children: [
                  {
                    index: true,
                    Component: page(
                      async () => (await import("./pages/inventory/InventorySparesListingPage")).InventorySparesListingPage,
                    ),
                  },
                  {
                    path: ":inventoryId",
                    Component: page(
                      async () => (await import("./pages/inventory/InventorySparesLotListPage")).InventorySparesLotListPage,
                    ),
                  },
                  {
                    path: ":inventoryId/:lotItemId",
                    Component: page(
                      async () => (await import("./pages/inventory/InventorySparesLotItemDetailPage")).InventorySparesLotItemDetailPage,
                    ),
                  },
                ],
              },
            ],
          },
          {
            path: "bulk_deals",
            children: [
              {
                path: "spares",
                children: [
                  {
                    index: true,
                    Component: page(
                      async () => (await import("./pages/bulk/BulkSparesListPage")).BulkSparesListPage,
                    ),
                  },

                  {
                    path: ":request_id",
                    children: [
                      {
                        index: true,
                        Component: page(
                          async () => (await import("./pages/bulk/BulkSpareDetailPage")).BulkSpareDetailPage,
                        ),
                      },
                      {
                        path: "items",
                        children: [
                          {
                            index: true,
                            Component: page(
                              async () => (await import("./pages/bulk/BulkSpareLotListPage")).BulkSpareLotListPage,
                            ),
                          },
                          {
                            path: ":item_id",
                            Component: page(
                              async () => (await import("./pages/bulk/BulkSpareLotListItemDetailPage")).BulkSpareLotListItemDetailPage,
                            ),
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },

          {
            path: "retailers",
            children: [
              {
                index: true,
                Component: page(
                  async () => (await import("./pages/retailer/RetailerListPage")).RetailerListPage,
                ),
              },
              {
                path: ":retailerId",
                Component: page(
                  async () => (await import("./pages/retailer/RetailerDetailPage")).RetailerDetailPage,
                ),
              },
            ],
          },
          {
            path: "orders",
            children: [
              {
                index: true,
                Component: page(
                  async () => (await import("./pages/order/OrderListPage")).OrderListPage,
                ),
              },
              {
                path: ":orderId",
                Component: page(
                  async () => (await import("./pages/order/OrderDetailPage")).OrderDetailPage,
                ),
              },
            ],
          },
          {
            path: "cancellations",
            children: [
              {
                index: true,
                Component: page(
                  async () => (await import("./pages/cancellation/CancellationListPage")).CancellationListPage,
                ),
              },
              {
                path: ":cancellationId",
                Component: page(
                  async () => (await import("./pages/cancellation/CancellationDetailPage")).CancellationDetailPage,
                ),
              },
            ],
          },
          {
            path: "refunds",
            children: [
              {
                index: true,
                Component: page(
                  async () => (await import("./pages/refund/RefundListPage")).RefundListPage,
                ),
              },
              {
                path: ":refundId",
                Component: page(
                  async () => (await import("./pages/refund/RefundDetailPage")).RefundDetailPage,
                ),
              },
            ],
          },
          {
            path: "refund_payments",
            children: [
              {
                index: true,
                Component: page(
                  async () => (await import("./pages/refund_Initiation/RefundInitiationListPage")).RefundInitiationListPage,
                ),
              },
              {
                path: ":refundInitiationId",
                Component: page(
                  async () => (await import("./pages/refund_Initiation/RefundInitiationDetailPage")).RefundInitiationDetailPage,
                ),
              },
            ],
          },
        ],
      },
    ],
  },
  { path: "/login", element: <LoginPage /> },
]);

function App() {
  return (
    <Suspense fallback={<div role="status">Loading...</div>}>
      <RouterProvider router={router} flushSync={flushSync} />
    </Suspense>
  );
}

export default App;
