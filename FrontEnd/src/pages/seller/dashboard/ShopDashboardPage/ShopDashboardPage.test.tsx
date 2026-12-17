import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { ShopDashboardPage } from "./ShopDashboardPage";

vi.mock("@/store/api/sellerApi", () => ({
  useGetSellerOrdersQuery: () => ({
    data: [{ _id: "ord1", status: "Processing", totalPrice: 100, cart: [{ _id: "1" }] }],
  }),
}));

vi.mock("@/store/api/catalogApi", () => ({
  useGetShopProductsQuery: () => ({ data: [{ _id: "p1" }] }),
}));

describe("ShopDashboardPage", () => {
  it("renders seller balance, stats, and recent orders", () => {
    const store = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer, auth: authReducer },
      preloadedState: {
        auth: {
          user: null,
          isAuthenticated: false,
          userLoading: false,
          seller: { _id: "s1", name: "Shop", availableBalance: 250 } as never,
          isSeller: true,
          sellerLoading: false,
        },
      },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <ShopDashboardPage />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByRole("heading", { name: "Seller Dashboard" })).toBeInTheDocument();
    expect(screen.getByText("$250.00")).toBeInTheDocument();
    expect(screen.getByText("Processing")).toBeInTheDocument();
  });
});
