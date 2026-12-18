import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import type { Product } from "@/types";
import { ProductDetailsCard } from "./ProductDetailsCard";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}));

const sampleProduct: Product = {
  _id: "p1",
  name: "Mechanical Keyboard",
  description: "Tactile switches",
  category: "Electronics",
  discountPrice: 120,
  stock: 5,
  images: [{ url: "https://example.com/kb.png" }],
  reviews: [],
  shopId: "s1",
  shop: {
    _id: "s1",
    name: "Key Shop",
    email: "k@example.com",
    address: "123 St",
    phoneNumber: "123",
    zipCode: "100",
    role: "Seller",
    avatar: { url: "" },
    availableBalance: 0,
  },
  sold_out: 3,
};

function renderModal(cartItems: never[] = [], wishlistItems: Product[] = []) {
  const store = configureStore({
    reducer: { cart: cartReducer, wishlist: wishlistReducer },
    preloadedState: { cart: { items: cartItems }, wishlist: { items: wishlistItems } },
  });
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter>
          <ProductDetailsCard product={sampleProduct} open={true} onOpenChange={vi.fn()} />
        </MemoryRouter>
      </Provider>
    ),
  };
}

describe("ProductDetailsCard", () => {
  it("adds to cart and toggles wishlist", async () => {
    const user = userEvent.setup();
    const { store } = renderModal();

    expect(screen.getByText("Mechanical Keyboard")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(store.getState().cart.items).toHaveLength(1);
    expect(toast.success).toHaveBeenCalled();

    const wishlistBtn = screen.getByRole("button", { name: /wishlist/i });
    await user.click(wishlistBtn);
    expect(store.getState().wishlist.items).toHaveLength(1);

    await user.click(wishlistBtn);
    expect(store.getState().wishlist.items).toHaveLength(0);
  });
});
