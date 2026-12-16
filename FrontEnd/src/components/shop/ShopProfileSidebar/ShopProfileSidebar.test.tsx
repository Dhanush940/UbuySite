import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import type { Shop } from "@/types";
import { ShopProfileSidebar } from "./ShopProfileSidebar";

const sampleShop: Shop = {
  _id: "s1",
  name: "Tech Haven",
  email: "tech@example.com",
  description: "Best gadgets in town",
  address: "123 Market St",
  phoneNumber: "555-0100",
  zipCode: "10001",
  role: "Seller",
  avatar: { url: "" },
  availableBalance: 0,
};

describe("ShopProfileSidebar", () => {
  it("renders shop details, product count, and rating", () => {
    render(<ShopProfileSidebar shop={sampleShop} productCount={12} avgRating="4.8" />);

    expect(screen.getByText("Tech Haven")).toBeInTheDocument();
    expect(screen.getByText("Best gadgets in town")).toBeInTheDocument();
    expect(screen.getByText("123 Market St")).toBeInTheDocument();
    expect(screen.getByText("555-0100")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("4.8/5")).toBeInTheDocument();
  });
});
