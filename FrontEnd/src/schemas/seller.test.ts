import { describe, expect, it } from "vitest";
import { createCouponSchema, createProductSchema } from "./seller";

describe("seller schemas", () => {
  it("validates product fields", () => {
    const invalid = createProductSchema.safeParse({
      name: "ab",
      description: "short",
      category: "",
      tags: "",
      originalPrice: "",
      discountPrice: "-5",
      stock: "-1",
    });
    expect(invalid.success).toBe(false);

    const valid = createProductSchema.safeParse({
      name: "Wireless Mouse",
      description: "Ergonomic wireless mouse with USB-C charging.",
      category: "Electronics",
      tags: "mouse,wireless",
      originalPrice: "49",
      discountPrice: "39",
      stock: "25",
    });
    expect(valid.success).toBe(true);
  });

  it("validates coupon percentage bounds", () => {
    const invalid = createCouponSchema.safeParse({
      name: "SAVE150",
      value: "150",
      minAmount: "",
      maxAmount: "",
      selectedProduct: "",
    });
    expect(invalid.success).toBe(false);

    const valid = createCouponSchema.safeParse({
      name: "SAVE20",
      value: "20",
      minAmount: "50",
      maxAmount: "200",
      selectedProduct: "",
    });
    expect(valid.success).toBe(true);
  });
});
