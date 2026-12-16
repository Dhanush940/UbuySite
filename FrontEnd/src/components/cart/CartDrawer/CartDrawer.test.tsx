import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import cartReducer from "@/store/slices/cartSlice";
import type { CartItem } from "@/types";
import { CartDrawer } from "./CartDrawer";

const sampleItem: CartItem = {
  _id: "p1",
  name: "Wireless Headphones",
  description: "Great sound",
  category: "Electronics",
  discountPrice: 50,
  stock: 5,
  images: [{ url: "" }],
  reviews: [],
  shopId: "s1",
  shop: {
    _id: "s1",
    name: "Tech Shop",
    email: "shop@example.com",
    address: "123 St",
    phoneNumber: "123",
    zipCode: "100",
    role: "Seller",
    avatar: { url: "" },
    availableBalance: 0,
  },
  sold_out: 0,
  qty: 2,
};

function renderDrawer(items: CartItem[] = [sampleItem]) {
  const store = configureStore({
    reducer: { cart: cartReducer },
    preloadedState: { cart: { items } },
  });

  const onClose = vi.fn();

  render(
    <Provider store={store}>
      <MemoryRouter>
        <CartDrawer open={true} onClose={onClose} />
      </MemoryRouter>
    </Provider>
  );

  return { store, onClose };
}

describe("CartDrawer", () => {
  it("renders empty state when cart has no items", () => {
    renderDrawer([]);
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it("updates quantity and removes items", async () => {
    const user = userEvent.setup();
    const { store } = renderDrawer();

    expect(screen.getByText("Wireless Headphones")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /checkout now \(\$100\.00\)/i })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /increase quantity of wireless headphones/i })
    );
    expect(store.getState().cart.items[0].qty).toBe(3);
    expect(
      screen.getByRole("link", { name: /checkout now \(\$150\.00\)/i })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /remove wireless headphones/i })
    );
    expect(store.getState().cart.items).toHaveLength(0);
  });
});
