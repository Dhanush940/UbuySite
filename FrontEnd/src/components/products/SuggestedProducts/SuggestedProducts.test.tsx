import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import type { Product } from "@/types";
import { SuggestedProducts } from "./SuggestedProducts";

const makeProduct = (id: string, category: string): Product => ({
  _id: id,
  name: `Item ${id}`,
  description: "Desc",
  category,
  discountPrice: 20,
  stock: 5,
  images: [{ url: "" }],
  reviews: [],
  shopId: "s1",
  shop: {
    _id: "s1",
    name: "Shop",
    email: "s@example.com",
    address: "Addr",
    phoneNumber: "123",
    zipCode: "100",
    role: "Seller",
    avatar: { url: "" },
    availableBalance: 0,
  },
  sold_out: 0,
});

describe("SuggestedProducts", () => {
  it("returns null when no related products match", () => {
    const { container } = render(
      <SuggestedProducts products={[makeProduct("1", "Books")]} category="Electronics" excludeId="1" />
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders related products in the same category excluding current id", () => {
    const store = configureStore({
      reducer: { cart: cartReducer, wishlist: wishlistReducer },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <SuggestedProducts
            products={[
              makeProduct("1", "Electronics"),
              makeProduct("2", "Electronics"),
              makeProduct("3", "Books"),
            ]}
            category="Electronics"
            excludeId="1"
          />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText("Related Products")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
    expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
    expect(screen.queryByText("Item 3")).not.toBeInTheDocument();
  });
});
