import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@/store/api/baseApi";
import { AdminProtectedRoute } from "./AdminProtectedRoute";

const mockUseGetUserQuery = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetUserQuery: () => mockUseGetUserQuery(),
  };
});

function renderRoute(
  authState: {
    user?: unknown;
    isAuthenticated?: boolean;
    isLoading?: boolean;
    isFetching?: boolean;
  } = {}
) {
  mockUseGetUserQuery.mockReturnValue({
    data: authState.user ?? (authState.isAuthenticated ? { _id: "u1", role: "user" } : null),
    isLoading: authState.isLoading ?? false,
    isFetching: authState.isFetching ?? false,
    isError: false,
  });

  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/login" element={<div>Login Page</div>} />
          <Route path="/" element={<div>Home Page</div>} />
          <Route
            path="/admin"
            element={
              <AdminProtectedRoute>
                <div>Admin Content</div>
              </AdminProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("AdminProtectedRoute", () => {
  beforeEach(() => {
    mockUseGetUserQuery.mockReset();
  });

  it("renders loader while isLoading is true", () => {
    renderRoute({ isLoading: true, isFetching: true });
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
  });

  it("redirects to /login when unauthenticated", () => {
    renderRoute({ isAuthenticated: false });
    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  it("redirects to / when authenticated user is not Admin", () => {
    renderRoute({ isAuthenticated: true, user: { _id: "u1", role: "user" } });
    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });

  it("renders children when user is Admin", () => {
    renderRoute({ isAuthenticated: true, user: { _id: "u1", role: "Admin" } });
    expect(screen.getByText("Admin Content")).toBeInTheDocument();
  });
});
