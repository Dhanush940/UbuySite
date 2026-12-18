import { useRoutes, type RouteObject } from "react-router-dom";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { adminRoutes } from "../adminRoutes";
import { authRoutes } from "../authRoutes";
import { publicRoutes } from "../publicRoutes";
import { sellerRoutes } from "../sellerRoutes";
import { userRoutes } from "../userRoutes";

export const appRouteConfig: RouteObject[] = [
  ...publicRoutes,
  ...authRoutes,
  ...userRoutes,
  ...sellerRoutes,
  ...adminRoutes,
  { path: "*", element: <NotFoundPage /> },
];

export function AppRoutes() {
  return useRoutes(appRouteConfig);
}
