import { Outlet, type RouteObject } from "react-router-dom";
import { ComingSoonPage } from "@/pages/ComingSoonPage";
import { SellerProtectedRoute } from "./SellerProtectedRoute";
import { ROUTES } from "./paths";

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
        element: <ComingSoonPage title="Shop Home" phase="Phase 6" />,
      },
      {
        path: ROUTES.SHOP_SETTINGS,
        element: <ComingSoonPage title="Shop Settings" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD,
        element: <ComingSoonPage title="Seller Dashboard" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD_CREATE_PRODUCT,
        element: <ComingSoonPage title="Create Product" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD_PRODUCTS,
        element: <ComingSoonPage title="All Products" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD_CREATE_EVENT,
        element: <ComingSoonPage title="Create Event" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD_EVENTS,
        element: <ComingSoonPage title="All Events" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD_ORDERS,
        element: <ComingSoonPage title="All Orders" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD_REFUNDS,
        element: <ComingSoonPage title="Refund Requests" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD_ORDER_DETAILS,
        element: <ComingSoonPage title="Shop Order Details" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD_COUPONS,
        element: <ComingSoonPage title="Coupons" phase="Phase 6" />,
      },
      {
        path: ROUTES.DASHBOARD_WITHDRAW,
        element: <ComingSoonPage title="Withdraw Money" phase="Phase 6" />,
      },
    ],
  },
];
