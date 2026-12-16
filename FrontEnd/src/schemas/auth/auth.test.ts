import { describe, expect, it } from "vitest";
import { loginSchema, signupSchema, shopCreateSchema } from "./auth";

describe("loginSchema", () => {
  it("accepts valid email and password", () => {
    const result = loginSchema.safeParse({
      email: " user@example.com ",
      password: "secret123",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("user@example.com");
    }
  });

  it("rejects invalid email or short password", () => {
    const result = loginSchema.safeParse({ email: "bad", password: "123" });
    expect(result.success).toBe(false);
  });
});

describe("signupSchema", () => {
  it("validates name, email, and password", () => {
    expect(
      signupSchema.safeParse({
        name: "Alice",
        email: "alice@example.com",
        password: "password1",
      }).success
    ).toBe(true);
    expect(
      signupSchema.safeParse({
        name: "A",
        email: "alice@example.com",
        password: "password1",
      }).success
    ).toBe(false);
  });
});

describe("shopCreateSchema", () => {
  it("validates all required shop fields", () => {
    expect(
      shopCreateSchema.safeParse({
        name: "My Shop",
        email: "shop@example.com",
        phoneNumber: "1234567890",
        address: "123 Market Street",
        zipCode: "10001",
        password: "password1",
      }).success
    ).toBe(true);
  });

  it("rejects non-digit phoneNumber or zipCode", () => {
    const result = shopCreateSchema.safeParse({
      name: "My Shop",
      email: "shop@example.com",
      phoneNumber: "123-456-7890",
      address: "123 Market Street",
      zipCode: "1000A",
      password: "password1",
    });
    expect(result.success).toBe(false);
  });
});
