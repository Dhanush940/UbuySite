import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/store";
import { Loader } from "@/components/layout/Loader";

export function SellerProtectedRoute({ children }: { children: ReactNode }) {
  const { sellerLoading, isSeller } = useAppSelector((state) => state.auth);

  if (sellerLoading) {
    return <Loader />;
  }

  if (!isSeller) {
    return <Navigate to="/shop-login" replace />;
  }

  return <>{children}</>;
}
