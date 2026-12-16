import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductInfoTabs } from "./ProductInfoTabs";

const sampleShop = {
  _id: "s1",
  name: "Tech Shop",
  email: "t@example.com",
  address: "123 St",
  phoneNumber: "123",
  zipCode: "100",
  role: "Seller",
  avatar: { url: "" },
  availableBalance: 0,
};

describe("ProductInfoTabs", () => {
  it("switches between details, reviews, and seller tabs", async () => {
    const user = userEvent.setup();
    render(
      <ProductInfoTabs
        description="Great product description"
        reviews={[]}
        shop={sampleShop}
        totalShopProducts={10}
        totalShopReviews={5}
      />
    );

    expect(screen.getByText("Great product description")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Product Reviews/i }));
    expect(screen.getByText("No reviews for this product yet.")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Seller Information/i }));
    expect(screen.getByText("Tech Shop")).toBeInTheDocument();
  });
});
