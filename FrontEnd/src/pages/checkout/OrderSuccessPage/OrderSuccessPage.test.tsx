import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { OrderSuccessPage } from "./OrderSuccessPage";

describe("OrderSuccessPage", () => {
  it("renders order success confirmation and navigation links", () => {
    render(
      <MemoryRouter>
        <OrderSuccessPage />
      </MemoryRouter>
    );
    expect(
      screen.getByRole("heading", { name: "Your order is successful!" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View Orders" })).toHaveAttribute(
      "href",
      "/profile"
    );
    expect(
      screen.getByRole("link", { name: "Continue Shopping" })
    ).toHaveAttribute("href", "/");
  });
});
