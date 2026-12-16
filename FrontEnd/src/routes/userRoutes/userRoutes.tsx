import { Outlet, type RouteObject } from "react-router-dom";
import { CheckoutPage } from "@/pages/checkout/CheckoutPage";
import { OrderSuccessPage } from "@/pages/checkout/OrderSuccessPage";
import { PaymentPage } from "@/pages/checkout/PaymentPage";
import { OrderDetailsPage } from "@/pages/profile/OrderDetailsPage";
import { ProfilePage } from "@/pages/profile/ProfilePage";
import { TrackOrderPage } from "@/pages/profile/TrackOrderPage";
import { ProtectedRoute } from "../ProtectedRoute";
import { ROUTES } from "../paths";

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
        element: <ProfilePage />,
      },
      {
        path: ROUTES.USER_ORDER_DETAILS,
        element: <OrderDetailsPage />,
      },
      {
        path: ROUTES.TRACK_ORDER,
        element: <TrackOrderPage />,
      },
    ],
  },
];
