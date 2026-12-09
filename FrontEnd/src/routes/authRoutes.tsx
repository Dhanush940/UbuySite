import type { RouteObject } from "react-router-dom";
import { ActivationPage } from "@/pages/auth/ActivationPage";
import { LoginPage } from "@/pages/auth/LoginPage";
import { SellerActivationPage } from "@/pages/auth/SellerActivationPage";
import { ShopCreatePage } from "@/pages/auth/ShopCreatePage";
import { ShopLoginPage } from "@/pages/auth/ShopLoginPage";
import { SignupPage } from "@/pages/auth/SignupPage";
import { ROUTES } from "./paths";

export const authRoutes: RouteObject[] = [
  { path: ROUTES.LOGIN, element: <LoginPage /> },
  { path: ROUTES.SIGN_UP, element: <SignupPage /> },
  { path: ROUTES.ACTIVATION, element: <ActivationPage /> },
  { path: ROUTES.SHOP_CREATE, element: <ShopCreatePage /> },
  { path: ROUTES.SHOP_LOGIN, element: <ShopLoginPage /> },
  { path: ROUTES.SHOP_ACTIVATION, element: <SellerActivationPage /> },
];
