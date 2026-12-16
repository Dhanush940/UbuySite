import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import authReducer, { type AuthState } from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { AdminProtectedRoute } from "./AdminProtectedRoute";

function renderRoute(authState: Partial<AuthState> = {}) {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer, auth: authReducer },
    preloadedState: {
      auth: {
        user: null,
        isAuthenticated: false,
        userLoading: false,
        seller: null,
        isSeller: false,
        sellerLoading: false,
        ...authState,
      },
    },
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
  it("renders loader while userLoading is true", () => {
    renderRoute({ userLoading: true });
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
  });

  it("redirects to /login when unauthenticated", () => {
    renderRoute({ isAuthenticated: false });
    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  it("redirects to / when authenticated user is not Admin", () => {
    renderRoute({ isAuthenticated: true, user: { _id: "u1", role: "user" } as never });
    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });

  it("renders children when user is Admin", () => {
    renderRoute({ isAuthenticated: true, user: { _id: "u1", role: "Admin" } as never });
    expect(screen.getByText("Admin Content")).toBeInTheDocument();
  });
});
