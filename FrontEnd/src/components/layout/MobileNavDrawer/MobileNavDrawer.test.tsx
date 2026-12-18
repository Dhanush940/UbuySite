import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { MobileNavDrawer } from "./MobileNavDrawer";

describe("MobileNavDrawer", () => {
  it("returns null when closed", () => {
    const { container } = render(
      <MemoryRouter>
        <MobileNavDrawer
          open={false}
          onClose={vi.fn()}
          searchTerm=""
          onSearchChange={vi.fn()}
          onSearchSubmit={vi.fn()}
          isSeller={false}
          isAuthenticated={false}
        />
      </MemoryRouter>
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders links, handles search input, and closes when close button clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onSearchChange = vi.fn();

    render(
      <MemoryRouter>
        <MobileNavDrawer
          open={true}
          onClose={onClose}
          searchTerm="phone"
          onSearchChange={onSearchChange}
          onSearchSubmit={(e) => e.preventDefault()}
          isSeller={true}
          isAuthenticated={false}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Seller Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Sign In")).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText("Search products..."), "s");
    expect(onSearchChange).toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("shows Become Seller and hides Sign In when authenticated non-seller", () => {
    render(
      <MemoryRouter>
        <MobileNavDrawer
          open={true}
          onClose={vi.fn()}
          searchTerm=""
          onSearchChange={vi.fn()}
          onSearchSubmit={vi.fn()}
          isSeller={false}
          isAuthenticated={true}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Become Seller")).toBeInTheDocument();
    expect(screen.queryByText("Sign In")).not.toBeInTheDocument();
  });
});
