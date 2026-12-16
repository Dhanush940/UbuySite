import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/store";
import { Loader } from "@/components/layout/Loader";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { userLoading, isAuthenticated } = useAppSelector(
    (state) => state.auth
  );

  if (userLoading) {
    return <Loader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
