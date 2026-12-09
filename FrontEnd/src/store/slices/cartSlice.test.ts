import { describe, expect, it } from "vitest";
import type { CartItem } from "@/types";
import cartReducer, {
  addToCart,
  clearCart,
  removeFromCart,
} from "./cartSlice";

const sampleItem: CartItem = {
  _id: "p1",
  name: "Sample Product",
  description: "Desc",
  category: "Others",
  discountPrice: 50,
  stock: 10,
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
  qty: 2,
};

describe("cartSlice", () => {
  it("adds, updates, removes, and clears cart items", () => {
    let state = cartReducer({ items: [] }, addToCart(sampleItem));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].qty).toBe(2);

    state = cartReducer(state, addToCart({ ...sampleItem, qty: 4 }));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].qty).toBe(4);

    state = cartReducer(state, removeFromCart("p1"));
    expect(state.items).toHaveLength(0);

    state = cartReducer(state, addToCart(sampleItem));
    state = cartReducer(state, clearCart());
    expect(state.items).toHaveLength(0);
  });
});
