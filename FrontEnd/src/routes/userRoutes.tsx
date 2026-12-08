import { Outlet, type RouteObject } from "react-router-dom";
import { ComingSoonPage } from "@/pages/ComingSoonPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { ROUTES } from "./paths";

export const userRoutes: RouteObject[] = [
  {
    element: (
      <ProtectedRoute>
        <Outlet />
      </ProtectedRoute>
    ),
    children: [
      {
        path: ROUTES.CHECKOUT,
        element: <ComingSoonPage title="Checkout" phase="Phase 4" />,
      },
      {
        path: ROUTES.PAYMENT,
        element: <ComingSoonPage title="Payment" phase="Phase 4" />,
      },
      {
        path: ROUTES.PROFILE,
        element: <ComingSoonPage title="Profile" phase="Phase 5" />,
      },
      {
        path: ROUTES.USER_ORDER_DETAILS,
        element: <ComingSoonPage title="Order Details" phase="Phase 5" />,
      },
      {
        path: ROUTES.TRACK_ORDER,
        element: <ComingSoonPage title="Track Order" phase="Phase 5" />,
      },
    ],
  },
];
