import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import authReducer, { type AuthState } from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { SellerProtectedRoute } from "./SellerProtectedRoute";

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
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/shop-login" element={<div>Shop Login Page</div>} />
          <Route
            path="/dashboard"
            element={
              <SellerProtectedRoute>
                <div>Seller Dashboard</div>
              </SellerProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("SellerProtectedRoute", () => {
  it("renders loader while sellerLoading is true", () => {
    renderRoute({ sellerLoading: true });
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
  });

  it("redirects to /shop-login when not a seller", () => {
    renderRoute({ isSeller: false });
    expect(screen.getByText("Shop Login Page")).toBeInTheDocument();
  });

  it("renders children when isSeller is true", () => {
    renderRoute({ isSeller: true });
    expect(screen.getByText("Seller Dashboard")).toBeInTheDocument();
  });
});
