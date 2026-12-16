import type { RouteObject } from "react-router-dom";
import { ActivationPage } from "@/pages/auth/user/ActivationPage";
import { LoginPage } from "@/pages/auth/user/LoginPage";
import { SignupPage } from "@/pages/auth/user/SignupPage";
import { SellerActivationPage } from "@/pages/auth/seller/SellerActivationPage";
import { ShopCreatePage } from "@/pages/auth/seller/ShopCreatePage";
import { ShopLoginPage } from "@/pages/auth/seller/ShopLoginPage";
import { ROUTES } from "../paths";

export const authRoutes: RouteObject[] = [
  { path: ROUTES.LOGIN, element: <LoginPage /> },
  { path: ROUTES.SIGN_UP, element: <SignupPage /> },
  { path: ROUTES.ACTIVATION, element: <ActivationPage /> },
  { path: ROUTES.SHOP_CREATE, element: <ShopCreatePage /> },
  { path: ROUTES.SHOP_LOGIN, element: <ShopLoginPage /> },
  { path: ROUTES.SHOP_ACTIVATION, element: <SellerActivationPage /> },
];
