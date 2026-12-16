import { describe, expect, it } from "vitest";
import { cn, formatCurrency } from "./utils";

describe("cn", () => {
  it("merges conditional and conflicting tailwind classes", () => {
    expect(cn("px-2 py-1", false && "hidden", "px-4")).toBe("py-1 px-4");
  });
});

describe("formatCurrency", () => {
  it("formats numbers as USD currency", () => {
    expect(formatCurrency(0)).toBe("$0.00");
    expect(formatCurrency(1234.5)).toBe("$1,234.50");
  });
});
