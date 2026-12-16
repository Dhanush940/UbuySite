import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders hero heading and primary CTA links", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );
    expect(
      screen.getByRole("heading", { name: /Best Collection for Home/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Shop Now/i })).toHaveAttribute(
      "href",
      "/products"
    );
    expect(
      screen.getByRole("link", { name: /Explore Events/i })
    ).toHaveAttribute("href", "/events");
  });
});
