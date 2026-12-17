import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ComingSoonPage } from "./ComingSoonPage";

describe("ComingSoonPage", () => {
  it("renders title, phase description, and back link", () => {
    render(
      <MemoryRouter>
        <ComingSoonPage title="Admin Dashboard" phase="Phase 7" />
      </MemoryRouter>
    );
    expect(screen.getByText("Admin Dashboard")).toBeInTheDocument();
    expect(screen.getByText(/Phase 7/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to Home/i })).toHaveAttribute("href", "/");
  });
});
