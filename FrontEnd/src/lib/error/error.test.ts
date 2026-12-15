import { describe, expect, it } from "vitest";
import { getApiErrorMessage } from "./error";

describe("getApiErrorMessage", () => {
  it("returns data.message when present on error object", () => {
    expect(getApiErrorMessage({ data: { message: "Invalid credentials" } })).toBe(
      "Invalid credentials"
    );
  });

  it("returns error.message when data.message is absent", () => {
    expect(getApiErrorMessage(new Error("Network failed"))).toBe("Network failed");
  });

  it("returns default fallback for non-object or empty errors", () => {
    expect(getApiErrorMessage(null)).toBe("Something went wrong. Please try again.");
    expect(getApiErrorMessage("oops")).toBe("Something went wrong. Please try again.");
    expect(getApiErrorMessage({})).toBe("Something went wrong. Please try again.");
  });

  it("uses custom fallback when provided", () => {
    expect(getApiErrorMessage(undefined, "Custom error")).toBe("Custom error");
  });
});
