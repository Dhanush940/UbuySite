import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useGetUserQuery } from "@/store/api/authApi";
import { Loader } from "@/components/layout/Loader";

export function AdminProtectedRoute({ children }: { children: ReactNode }) {
  const { data: user, isLoading, isError } = useGetUserQuery();

  if (isLoading) {
    return <Loader />;
  }

  if (isError || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "Admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
