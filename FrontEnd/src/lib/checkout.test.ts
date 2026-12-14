import { describe, expect, it } from "vitest";
import type { CartItem, CouponCode } from "@/types";
import {
  calculateCouponDiscount,
  calculateOrderTotal,
  calculateShipping,
  calculateSubtotal,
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
});
