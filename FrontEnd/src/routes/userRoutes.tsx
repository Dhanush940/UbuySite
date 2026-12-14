import { Outlet, type RouteObject } from "react-router-dom";
import { ComingSoonPage } from "@/pages/ComingSoonPage";
import { CheckoutPage } from "@/pages/checkout/CheckoutPage";
import { OrderSuccessPage } from "@/pages/checkout/OrderSuccessPage";
import { PaymentPage } from "@/pages/checkout/PaymentPage";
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
        element: <CheckoutPage />,
      },
      {
        path: ROUTES.PAYMENT,
        element: <PaymentPage />,
      },
      {
        path: ROUTES.ORDER_SUCCESS,
        element: <OrderSuccessPage />,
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
