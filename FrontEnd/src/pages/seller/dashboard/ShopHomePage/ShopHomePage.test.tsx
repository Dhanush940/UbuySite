import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/store/slices/authSlice";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import { baseApi } from "@/store/api/baseApi";
import { ShopHomePage } from "./ShopHomePage";

vi.mock("@/store/api/catalogApi", () => ({
  useGetShopInfoQuery: () => ({
    data: {
      _id: "s1",
      name: "My Shop",
      address: "123 St",
      phoneNumber: "555",
      avatar: { url: "" },
    },
  }),
  useGetShopProductsQuery: () => ({
    data: [
      {
        _id: "p1",
        name: "Shop Item",
        discountPrice: 20,
        stock: 5,
        images: [{ url: "https://example.com/1.png" }],
        reviews: [{ rating: 4 }],
        shopId: "s1",
        shop: { _id: "s1", name: "My Shop" },
        sold_out: 1,
      },
    ],
  }),
  useGetShopEventsQuery: () => ({ data: [] }),
}));

describe("ShopHomePage", () => {
  it("renders shop sidebar and products", () => {
    const store = configureStore({
      reducer: {
        [baseApi.reducerPath]: baseApi.reducer,
        auth: authReducer,
        cart: cartReducer,
        wishlist: wishlistReducer,
      },
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={["/shop/s1"]}>
          <Routes>
            <Route path="/shop/:id" element={<ShopHomePage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getAllByText("My Shop").length).toBeGreaterThan(0);
    expect(screen.getByText("Shop Item")).toBeInTheDocument();
  });
});
