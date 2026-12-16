import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/store";
import { Loader } from "@/components/layout/Loader";

export function AdminProtectedRoute({ children }: { children: ReactNode }) {
  const { userLoading, isAuthenticated, user } = useAppSelector(
    (state) => state.auth
  );

  if (userLoading) {
    return <Loader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "Admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
