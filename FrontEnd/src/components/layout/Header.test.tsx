import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it } from "vitest";
import authReducer from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { Header } from "./Header";

function renderHeader(preloadedAuth = {}) {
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
        ...preloadedAuth,
      },
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Header cartCount={3} wishlistCount={2} />
      </MemoryRouter>
    </Provider>
  );
}

describe("Header", () => {
  it("renders brand logo, navigation links, and cart/wishlist counts", () => {
    renderHeader();
    expect(screen.getByText("UBuy")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Products" })).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /become seller/i })
    ).toBeInTheDocument();
  });

  it("shows Dashboard link when seller is authenticated", () => {
    renderHeader({ isSeller: true });
    expect(
      screen.getByRole("link", { name: /dashboard/i })
    ).toBeInTheDocument();
  });
});
