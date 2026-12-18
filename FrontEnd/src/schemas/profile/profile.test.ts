import { describe, expect, it } from "vitest";
import { addressSchema, changePasswordSchema } from "./profile";

describe("profile schemas", () => {
  it("validates address fields and rejects missing required values", () => {
    const invalid = addressSchema.safeParse({
      country: "",
      city: "",
      address1: "12",
      address2: "",
      zipCode: "1",
      addressType: "",
    });
    expect(invalid.success).toBe(false);

    const valid = addressSchema.safeParse({
      country: "US",
      city: "NY",
      address1: "123 Main Street",
      address2: "Apt 4B",
      zipCode: "10001",
      addressType: "Home",
    });
    expect(valid.success).toBe(true);
  });

  it("validates password length and confirmation match", () => {
    const mismatch = changePasswordSchema.safeParse({
      oldPassword: "oldpass",
      newPassword: "newpassword1",
      confirmPassword: "differentpassword",
    });
    expect(mismatch.success).toBe(false);
    if (!mismatch.success) {
      expect(mismatch.error.flatten().fieldErrors.confirmPassword).toContain(
        "Passwords do not match"
      );
    }

    const valid = changePasswordSchema.safeParse({
      oldPassword: "oldpass",
      newPassword: "newpassword1",
      confirmPassword: "newpassword1",
    });
    expect(valid.success).toBe(true);
  });
});
