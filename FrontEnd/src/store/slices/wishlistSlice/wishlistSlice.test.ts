import { describe, expect, it, vi } from "vitest";
import type { Product } from "@/types";
import wishlistReducer, {
  addToWishlist,
  removeFromWishlist,
} from "./wishlistSlice";

const sampleProduct: Product = {
  _id: "w1",
  name: "Wishlist Product",
  description: "Desc",
  category: "Others",
  discountPrice: 99,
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
};

describe("wishlistSlice", () => {
  it("adds unique products and removes them by id", () => {
    let state = wishlistReducer({ items: [] }, addToWishlist(sampleProduct));
    expect(state.items).toHaveLength(1);

    // Duplicate add should be ignored
    state = wishlistReducer(state, addToWishlist(sampleProduct));
    expect(state.items).toHaveLength(1);

    state = wishlistReducer(state, removeFromWishlist("w1"));
    expect(state.items).toHaveLength(0);
  });

  it("handles localStorage parse and quota errors gracefully", async () => {
    localStorage.setItem("ubuy_wishlist_items", "{invalid-json");
    vi.resetModules();
    const { default: freshReducer, removeFromWishlist: freshRemove } = await import(
      "./wishlistSlice"
    );
    expect(freshReducer(undefined, freshRemove("w1")).items).toEqual([]);

    const setSpy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    expect(() => freshReducer(undefined, freshRemove("w1"))).not.toThrow();
    setSpy.mockRestore();
  });
});
