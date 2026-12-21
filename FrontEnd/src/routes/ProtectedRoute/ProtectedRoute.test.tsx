import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { baseApi } from "@/store/api/baseApi";
import { ProtectedRoute } from "./ProtectedRoute";
import { AdminProtectedRoute } from "../AdminProtectedRoute";

const mockUseGetUserQuery = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetUserQuery: () => mockUseGetUserQuery(),
  };
});

function renderWithAuth(
  ui: React.ReactNode,
  authOverrides: {
    user?: unknown;
    isAuthenticated?: boolean;
    isLoading?: boolean;
    isFetching?: boolean;
  } = {}
) {
  mockUseGetUserQuery.mockReturnValue({
    data:
      authOverrides.user ??
      (authOverrides.isAuthenticated ? { _id: "u1", name: "User" } : null),
    isLoading: authOverrides.isLoading ?? false,
    isFetching: authOverrides.isFetching ?? false,
    isError: false,
  });

  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/protected"]}>
        <Routes>
          <Route path="/protected" element={ui} />
          <Route path="/login" element={<div>Login Page</div>} />
          <Route path="/" element={<div>Home Page</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("Route guards", () => {
  beforeEach(() => {
    mockUseGetUserQuery.mockReset();
  });

  it("renders loader while isLoading is true", () => {
    renderWithAuth(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
      { isLoading: true, isFetching: true }
    );
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
  });

  it("redirects unauthenticated users to /login", () => {
    renderWithAuth(
      <ProtectedRoute>
        <div>Secret</div>
      </ProtectedRoute>
    );
    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  it("renders children when user is authenticated", () => {
    renderWithAuth(
      <ProtectedRoute>
        <div>Secret</div>
      </ProtectedRoute>,
      { isAuthenticated: true }
    );
    expect(screen.getByText("Secret")).toBeInTheDocument();
  });

  it("redirects non-admin users from AdminProtectedRoute to /", () => {
    renderWithAuth(
      <AdminProtectedRoute>
        <div>Admin Panel</div>
      </AdminProtectedRoute>,
      {
        isAuthenticated: true,
        user: {
          _id: "1",
          name: "Test",
          email: "test@example.com",
          role: "user",
          avatar: { url: "" },
          addresses: [],
        },
      }
    );
    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });
});
