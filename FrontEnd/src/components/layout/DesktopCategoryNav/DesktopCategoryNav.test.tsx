import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { DesktopCategoryNav } from "./DesktopCategoryNav";

describe("DesktopCategoryNav", () => {
  it("opens categories dropdown and navigates on category click", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<DesktopCategoryNav />} />
          <Route path="/products" element={<div>Products Filtered</div>} />
        </Routes>
      </MemoryRouter>
    );

    await user.click(screen.getByRole("button", { name: /All Categories/i }));
    const firstItem = screen.getAllByRole("menuitem")[0];
    await user.click(firstItem);

    expect(screen.getByText("Products Filtered")).toBeInTheDocument();
  });
});
