import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it } from "vitest";
import authReducer, { type AuthState } from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { ProtectedRoute } from "./ProtectedRoute";
import { AdminProtectedRoute } from "../AdminProtectedRoute";

function renderWithAuth(
  ui: React.ReactNode,
  authOverrides: Partial<AuthState> = {}
) {
  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      auth: authReducer,
    },
    preloadedState: {
      auth: {
        user: null,
        isAuthenticated: false,
        userLoading: false,
        seller: null,
        isSeller: false,
        sellerLoading: false,
        ...authOverrides,
      },
    },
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
  it("renders loader while userLoading is true", () => {
    renderWithAuth(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
      { userLoading: true }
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
