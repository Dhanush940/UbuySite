import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductImageGallery } from "./ProductImageGallery";

describe("ProductImageGallery", () => {
  it("renders main image and switches on thumbnail click", async () => {
    const user = userEvent.setup();
    render(
      <ProductImageGallery
        alt="Phone"
        images={[
          { public_id: "1", url: "https://example.com/1.png" },
          { public_id: "2", url: "https://example.com/2.png" },
        ]}
      />
    );

    const mainImg = screen.getByAltText("Phone");
    expect(mainImg).toHaveAttribute("src", "https://example.com/1.png");

    await user.click(screen.getByAltText("Phone 2").closest("button")!);
    expect(mainImg).toHaveAttribute("src", "https://example.com/2.png");
  });
});
