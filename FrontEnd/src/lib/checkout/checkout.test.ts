import { describe, expect, it, vi } from "vitest";
import type { CartItem, CouponCode } from "@/types";
import {
  calculateCouponDiscount,
  calculateOrderTotal,
  calculateShipping,
  calculateSubtotal,
  clearLatestOrderDraft,
  loadLatestOrderDraft,
  saveLatestOrderDraft,
} from "./checkout";

const makeItem = (id: string, shopId: string, price: number, qty: number): CartItem => ({
  _id: id,
  name: `Product ${id}`,
  description: "Desc",
  category: "Others",
  discountPrice: price,
  stock: 20,
  images: [{ url: "" }],
  reviews: [],
  shopId,
  shop: {
    _id: shopId,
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
  qty,
});

describe("checkout helpers", () => {
  it("calculates subtotal, capped shipping, and total", () => {
    const items = [makeItem("1", "s1", 100, 2), makeItem("2", "s2", 400, 1)];
    const subtotal = calculateSubtotal(items);
    expect(subtotal).toBe(600);

    // 10% of 600 is 60, capped at 50
    const shipping = calculateShipping(subtotal);
    expect(shipping).toBe(50);

    expect(calculateOrderTotal(subtotal, shipping, 20)).toBe(630);
  });

  it("applies coupon discount only to matching shop items", () => {
    const items = [makeItem("1", "s1", 100, 2), makeItem("2", "s2", 400, 1)];
    const coupon: CouponCode = {
      _id: "c1",
      name: "SAVE10",
      value: 10,
      shopId: "s1",
    };

    const result = calculateCouponDiscount(items, coupon);
    expect(result.valid).toBe(true);
    expect(result.eligibleSubtotal).toBe(200);
    expect(result.discount).toBe(20);

    const invalidResult = calculateCouponDiscount(items, {
      ...coupon,
      shopId: "s999",
    });
    expect(invalidResult.valid).toBe(false);
    expect(invalidResult.discount).toBe(0);
  });

  it("caps coupon discount at maxAmount", () => {
    const items = [makeItem("1", "s1", 200, 1)];
    const coupon: CouponCode = {
      _id: "c2",
      name: "SAVE50",
      value: 50,
      maxAmount: 30,
      shopId: "s1",
    };
    const result = calculateCouponDiscount(items, coupon);
    expect(result.valid).toBe(true);
    expect(result.discount).toBe(30);
  });

  it("saves, loads, and clears latest order draft with storage error handling", () => {
    localStorage.clear();
    expect(loadLatestOrderDraft()).toBeNull();

    const draft = {
      cart: [makeItem("1", "s1", 50, 1)],
      shippingAddress: {
        country: "US",
        city: "NYC",
        address1: "123 St",
        address2: "",
        zipCode: "10001",
      },
      subTotalPrice: 50,
      shipping: 5,
      discountPrice: 0,
      totalPrice: 55,
    };
    saveLatestOrderDraft(draft);
    expect(loadLatestOrderDraft()).toEqual(draft);

    localStorage.setItem("latestOrder", JSON.stringify({ cart: [] }));
    expect(loadLatestOrderDraft()).toBeNull();

    localStorage.setItem("latestOrder", "{invalid-json");
    expect(loadLatestOrderDraft()).toBeNull();

    clearLatestOrderDraft();
    expect(loadLatestOrderDraft()).toBeNull();

    const setSpy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    const rmSpy = vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("err");
    });
    expect(() => saveLatestOrderDraft(draft)).not.toThrow();
    expect(() => clearLatestOrderDraft()).not.toThrow();
    setSpy.mockRestore();
    rmSpy.mockRestore();
  });
});
