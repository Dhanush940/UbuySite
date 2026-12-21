import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useGetSellerQuery } from "@/store/api/authApi";
import { Loader } from "@/components/layout/Loader";

export function SellerProtectedRoute({ children }: { children: ReactNode }) {
  const { data: seller, isLoading, isError } = useGetSellerQuery();

  if (isLoading) {
    return <Loader />;
  }

  if (isError || !seller) {
    return <Navigate to="/shop-login" replace />;
  }

  return <>{children}</>;
}
