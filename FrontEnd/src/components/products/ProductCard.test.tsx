import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it } from "vitest";
import type { Product } from "@/types";
import authReducer from "@/store/slices/authSlice";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import { baseApi } from "@/store/api/baseApi";
import { ProductCard } from "./ProductCard";

const mockProduct: Product = {
  _id: "prod-1",
  name: "Wireless Noise Cancelling Headphones",
  description: "High quality audio",
  category: "Music and Gaming",
  originalPrice: 299,
  discountPrice: 199,
  stock: 5,
  images: [{ url: "https://example.com/headphones.png" }],
  reviews: [],
  ratings: 4.5,
  shopId: "shop-1",
  shop: {
    _id: "shop-1",
    name: "Audio Store",
    email: "audio@example.com",
    address: "123 Main St",
    phoneNumber: "1234567890",
    zipCode: "10001",
    role: "Seller",
    avatar: { url: "" },
    availableBalance: 0,
  },
  sold_out: 12,
};

function renderProductCard() {
  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      auth: authReducer,
      cart: cartReducer,
      wishlist: wishlistReducer,
    },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });

  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter>
          <ProductCard product={mockProduct} />
        </MemoryRouter>
      </Provider>
    ),
  };
}

describe("ProductCard", () => {
  it("renders product title, shop name, price, and sold count", () => {
    renderProductCard();
    expect(
      screen.getByText("Wireless Noise Cancelling Headphones")
    ).toBeInTheDocument();
    expect(screen.getByText("Audio Store")).toBeInTheDocument();
    expect(screen.getByText("$199.00")).toBeInTheDocument();
    expect(screen.getByText("12 sold")).toBeInTheDocument();
  });

  it("adds product to cart and wishlist when action buttons are clicked", async () => {
    const user = userEvent.setup();
    const { store } = renderProductCard();

    await user.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(store.getState().cart.items).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: /add to wishlist/i }));
    expect(store.getState().wishlist.items).toHaveLength(1);
  });
});
