import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AboutPage } from "./AboutPage";

describe("AboutPage", () => {
  it("renders About UBuy heading and highlights", () => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>
    );
    expect(screen.getByRole("heading", { name: "About UBuy" })).toBeInTheDocument();
    expect(screen.getByText("Empowering Independent Sellers")).toBeInTheDocument();
  });
});
