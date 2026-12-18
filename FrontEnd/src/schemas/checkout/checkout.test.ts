import { describe, expect, it } from "vitest";
import { shippingAddressSchema } from "./checkout";

describe("shippingAddressSchema", () => {
  it("accepts a valid shipping address", () => {
    const result = shippingAddressSchema.safeParse({
      country: "US",
      city: "New York",
      address1: "123 Main St",
      address2: "",
      zipCode: " 10001 ",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.zipCode).toBe("10001");
    }
  });

  it("rejects missing required fields or invalid zipCode length", () => {
    const result = shippingAddressSchema.safeParse({
      country: "",
      city: "",
      address1: "12",
      address2: "",
      zipCode: "1",
    });
    expect(result.success).toBe(false);
  });
});
