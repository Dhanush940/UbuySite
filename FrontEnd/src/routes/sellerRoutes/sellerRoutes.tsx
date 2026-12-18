import { Outlet, type RouteObject } from "react-router-dom";
import { ShopAllCouponsPage } from "@/pages/seller/coupons/ShopAllCouponsPage";
import { ShopAllEventsPage } from "@/pages/seller/events/ShopAllEventsPage";
import { ShopCreateEventPage } from "@/pages/seller/events/ShopCreateEventPage";
import { ShopAllOrdersPage } from "@/pages/seller/orders/ShopAllOrdersPage";
import { ShopAllRefundsPage } from "@/pages/seller/orders/ShopAllRefundsPage";
import { ShopOrderDetailsPage } from "@/pages/seller/orders/ShopOrderDetailsPage";
import { ShopAllProductsPage } from "@/pages/seller/products/ShopAllProductsPage";
import { ShopCreateProductPage } from "@/pages/seller/products/ShopCreateProductPage";
import { ShopDashboardPage } from "@/pages/seller/dashboard/ShopDashboardPage";
import { ShopHomePage } from "@/pages/seller/dashboard/ShopHomePage";
import { ShopSettingsPage } from "@/pages/seller/settings/ShopSettingsPage";
import { ShopWithdrawMoneyPage } from "@/pages/seller/withdraw/ShopWithdrawMoneyPage";
import { SellerProtectedRoute } from "../SellerProtectedRoute";
import { ROUTES } from "../paths";

export const sellerRoutes: RouteObject[] = [
  {
    element: (
      <SellerProtectedRoute>
        <Outlet />
      </SellerProtectedRoute>
    ),
    children: [
      {
        path: ROUTES.SHOP_HOME,
        element: <ShopHomePage />,
      },
      {
        path: ROUTES.SHOP_SETTINGS,
        element: <ShopSettingsPage />,
      },
      {
        path: ROUTES.DASHBOARD,
        element: <ShopDashboardPage />,
      },
      {
        path: ROUTES.DASHBOARD_CREATE_PRODUCT,
        element: <ShopCreateProductPage />,
      },
      {
        path: ROUTES.DASHBOARD_PRODUCTS,
        element: <ShopAllProductsPage />,
      },
      {
        path: ROUTES.DASHBOARD_CREATE_EVENT,
        element: <ShopCreateEventPage />,
      },
      {
        path: ROUTES.DASHBOARD_EVENTS,
        element: <ShopAllEventsPage />,
      },
      {
        path: ROUTES.DASHBOARD_ORDERS,
        element: <ShopAllOrdersPage />,
      },
      {
        path: ROUTES.DASHBOARD_REFUNDS,
        element: <ShopAllRefundsPage />,
      },
      {
        path: ROUTES.DASHBOARD_ORDER_DETAILS,
        element: <ShopOrderDetailsPage />,
      },
      {
        path: ROUTES.DASHBOARD_COUPONS,
        element: <ShopAllCouponsPage />,
      },
      {
        path: ROUTES.DASHBOARD_WITHDRAW,
        element: <ShopWithdrawMoneyPage />,
      },
    ],
  },
];
