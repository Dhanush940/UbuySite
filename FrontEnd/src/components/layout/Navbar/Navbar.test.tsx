import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Navbar } from "./Navbar";

describe("Navbar", () => {
  it("renders horizontal navigation links and highlights active route", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar />
      </MemoryRouter>
    );
    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).toHaveClass("text-emerald-300");
  });

  it("renders vertical layout and invokes onNavigate when clicked", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Navbar vertical onNavigate={onNavigate} />
      </MemoryRouter>
    );
    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).toHaveClass("text-primary");

    await user.click(homeLink);
    expect(onNavigate).toHaveBeenCalledTimes(1);
  });
});
