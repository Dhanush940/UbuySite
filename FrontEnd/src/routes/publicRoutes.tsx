import type { RouteObject } from "react-router-dom";
import { ComingSoonPage } from "@/pages/ComingSoonPage";
import { HomePage } from "@/pages/HomePage";
import { ROUTES } from "./paths";

export const publicRoutes: RouteObject[] = [
  { path: ROUTES.HOME, element: <HomePage /> },
  {
    path: ROUTES.PRODUCTS,
    element: <ComingSoonPage title="Products" phase="Phase 3" />,
  },
  {
    path: ROUTES.PRODUCT_DETAILS,
    element: <ComingSoonPage title="Product Details" phase="Phase 3" />,
  },
  {
    path: ROUTES.BEST_SELLING,
    element: <ComingSoonPage title="Best Selling" phase="Phase 3" />,
  },
  {
    path: ROUTES.EVENTS,
    element: <ComingSoonPage title="Events" phase="Phase 3" />,
  },
  {
    path: ROUTES.FAQ,
    element: <ComingSoonPage title="FAQ" phase="Phase 3" />,
  },
  {
    path: ROUTES.ABOUT,
    element: <ComingSoonPage title="About Us" phase="Phase 3" />,
  },
  {
    path: ROUTES.CAREERS,
    element: <ComingSoonPage title="Careers" phase="Phase 3" />,
  },
  {
    path: ROUTES.SHOP_PREVIEW,
    element: <ComingSoonPage title="Shop Preview" phase="Phase 3" />,
  },
  {
    path: ROUTES.ORDER_SUCCESS,
    element: <ComingSoonPage title="Order Success" phase="Phase 4" />,
  },
];
