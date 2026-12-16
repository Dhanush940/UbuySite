import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import type { Product } from "@/types";
import { BestDeals } from "./BestDeals";

const makeProduct = (id: string, sold_out: number): Product => ({
  _id: id,
  name: `Product ${id}`,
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
  sold_out,
});

describe("BestDeals", () => {
  it("returns null when products is empty", () => {
    const { container } = render(<BestDeals products={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders top 5 best-selling products", () => {
    const store = configureStore({
      reducer: { cart: cartReducer, wishlist: wishlistReducer },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <BestDeals products={[makeProduct("1", 10), makeProduct("2", 50)]} />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText("Best Deals")).toBeInTheDocument();
    expect(screen.getByText("Product 1")).toBeInTheDocument();
    expect(screen.getByText("Product 2")).toBeInTheDocument();
  });
});
