import { Outlet, type RouteObject } from "react-router-dom";
import { ComingSoonPage } from "@/pages/ComingSoonPage";
import { AdminProtectedRoute } from "../AdminProtectedRoute";
import { ROUTES } from "../paths";

export const adminRoutes: RouteObject[] = [
  {
    element: (
      <AdminProtectedRoute>
        <Outlet />
      </AdminProtectedRoute>
    ),
    children: [
      {
        path: ROUTES.ADMIN_DASHBOARD,
        element: <ComingSoonPage title="Admin Dashboard" phase="Phase 7" />,
      },
      {
        path: ROUTES.ADMIN_USERS,
        element: <ComingSoonPage title="Admin Users" phase="Phase 7" />,
      },
      {
        path: ROUTES.ADMIN_SELLERS,
        element: <ComingSoonPage title="Admin Sellers" phase="Phase 7" />,
      },
      {
        path: ROUTES.ADMIN_ORDERS,
        element: <ComingSoonPage title="Admin Orders" phase="Phase 7" />,
      },
      {
        path: ROUTES.ADMIN_PRODUCTS,
        element: <ComingSoonPage title="Admin Products" phase="Phase 7" />,
      },
      {
        path: ROUTES.ADMIN_EVENTS,
        element: <ComingSoonPage title="Admin Events" phase="Phase 7" />,
      },
      {
        path: ROUTES.ADMIN_WITHDRAW_REQUESTS,
        element: <ComingSoonPage title="Withdraw Requests" phase="Phase 7" />,
      },
    ],
  },
];
