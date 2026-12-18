import { describe, expect, it, vi } from "vitest";
import type { CartItem } from "@/types";
import cartReducer, {
  addToCart,
  clearCart,
  removeFromCart,
  updateCartQuantity,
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

    state = cartReducer(state, updateCartQuantity({ id: "p1", qty: 15 }));
    expect(state.items[0].qty).toBe(10); // clamped to stock

    state = cartReducer(state, updateCartQuantity({ id: "p1", qty: 0 }));
    expect(state.items).toHaveLength(0);

    state = cartReducer(state, addToCart(sampleItem));
    state = cartReducer(state, removeFromCart("p1"));
    expect(state.items).toHaveLength(0);

    state = cartReducer(state, addToCart(sampleItem));
    state = cartReducer(state, clearCart());
    expect(state.items).toHaveLength(0);
  });

  it("removes item when updateCartQuantity receives qty <= 0 and handles stock <= 0 or missing item", () => {
    let state = cartReducer(undefined, addToCart({ ...sampleItem, stock: 0 }));
    state = cartReducer(state, updateCartQuantity({ id: "p1", qty: 5 }));
    expect(state.items[0].qty).toBe(5);

    state = cartReducer(state, updateCartQuantity({ id: "missing", qty: 2 }));
    expect(state.items).toHaveLength(1);

    state = cartReducer(state, updateCartQuantity({ id: "p1", qty: 0 }));
    expect(state.items).toHaveLength(0);
  });

  it("handles localStorage parse and quota errors gracefully", async () => {
    localStorage.setItem("ubuy_cart_items", "{invalid-json");
    vi.resetModules();
    const { default: freshReducer, clearCart: freshClear } = await import("./cartSlice");
    expect(freshReducer(undefined, freshClear()).items).toEqual([]);

    const setSpy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    expect(() => freshReducer(undefined, freshClear())).not.toThrow();
    setSpy.mockRestore();
  });
});
