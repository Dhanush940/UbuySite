import type { RouteObject } from "react-router-dom";
import { AboutPage } from "@/pages/AboutPage";
import { BestSellingPage } from "@/pages/BestSellingPage";
import { CareersPage } from "@/pages/CareersPage";
import { ComingSoonPage } from "@/pages/ComingSoonPage";
import { EventsPage } from "@/pages/EventsPage";
import { FAQPage } from "@/pages/FAQPage";
import { HomePage } from "@/pages/HomePage";
import { ProductDetailsPage } from "@/pages/ProductDetailsPage";
import { ProductsPage } from "@/pages/ProductsPage";
import { ShopPreviewPage } from "@/pages/ShopPreviewPage";
import { ROUTES } from "../paths";

export const publicRoutes: RouteObject[] = [
  { path: ROUTES.HOME, element: <HomePage /> },
  { path: ROUTES.PRODUCTS, element: <ProductsPage /> },
  { path: ROUTES.PRODUCT_DETAILS, element: <ProductDetailsPage /> },
  { path: ROUTES.BEST_SELLING, element: <BestSellingPage /> },
  { path: ROUTES.EVENTS, element: <EventsPage /> },
  { path: ROUTES.FAQ, element: <FAQPage /> },
  { path: ROUTES.ABOUT, element: <AboutPage /> },
  { path: ROUTES.CAREERS, element: <CareersPage /> },
  { path: ROUTES.SHOP_PREVIEW, element: <ShopPreviewPage /> },
  {
    path: ROUTES.ORDER_SUCCESS,
    element: <ComingSoonPage title="Order Success" phase="Phase 4" />,
  },
];
