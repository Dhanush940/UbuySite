import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import wishlistReducer from "@/store/slices/wishlistSlice";
import cartReducer from "@/store/slices/cartSlice";
import type { Product } from "@/types";
import { WishlistDrawer } from "./WishlistDrawer";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const sampleProduct: Product = {
  _id: "w1",
  name: "Wireless Mouse",
  description: "Ergonomic mouse",
  category: "Electronics",
  discountPrice: 25,
  stock: 5,
  images: [{ url: "" }],
  reviews: [],
  shopId: "s1",
  shop: {
    _id: "s1",
    name: "Tech Shop",
    email: "t@example.com",
    address: "123 St",
    phoneNumber: "123",
    zipCode: "100",
    role: "Seller",
    avatar: { url: "" },
    availableBalance: 0,
  },
  sold_out: 0,
};

function renderDrawer(items: Product[] = [], open = true) {
  const store = configureStore({
    reducer: { wishlist: wishlistReducer, cart: cartReducer },
    preloadedState: { wishlist: { items }, cart: { items: [] } },
  });
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter>
          <WishlistDrawer open={open} onClose={vi.fn()} />
        </MemoryRouter>
      </Provider>
    ),
  };
}

describe("WishlistDrawer", () => {
  it("renders empty state when wishlist has no items", () => {
    renderDrawer([]);
    expect(screen.getByText(/Wishlist \(0 items\)/i)).toBeInTheDocument();
  });

  it("moves item to cart and removes item from wishlist", async () => {
    const user = userEvent.setup();
    const { store } = renderDrawer([sampleProduct]);

    await user.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(store.getState().cart.items).toHaveLength(1);
    expect(store.getState().wishlist.items).toHaveLength(0);
    expect(toast.success).toHaveBeenCalled();
  });

  it("shows error when moving out-of-stock item and allows removing", async () => {
    const user = userEvent.setup();
    const { store } = renderDrawer([{ ...sampleProduct, stock: 0 }]);

    await user.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(toast.error).toHaveBeenCalledWith("Product is out of stock!");

    await user.click(screen.getByRole("button", { name: /remove/i }));
    expect(store.getState().wishlist.items).toHaveLength(0);
  });
});
