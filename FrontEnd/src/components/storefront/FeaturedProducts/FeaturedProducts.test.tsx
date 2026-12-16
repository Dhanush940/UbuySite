import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import type { Product } from "@/types";
import { FeaturedProducts } from "./FeaturedProducts";

const sampleProduct: Product = {
  _id: "1",
  name: "Featured Item",
  description: "Desc",
  category: "Cat",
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
  sold_out: 1,
};

describe("FeaturedProducts", () => {
  it("returns null when products is empty", () => {
    const { container } = render(<FeaturedProducts products={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders featured products", () => {
    const store = configureStore({
      reducer: { cart: cartReducer, wishlist: wishlistReducer },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <FeaturedProducts products={[sampleProduct]} />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText("Featured Products")).toBeInTheDocument();
    expect(screen.getByText("Featured Item")).toBeInTheDocument();
  });
});
