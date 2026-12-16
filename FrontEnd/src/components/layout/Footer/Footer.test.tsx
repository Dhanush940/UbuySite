import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { toast } from "sonner";
import { Footer } from "./Footer";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
  },
}));

describe("Footer", () => {
  it("renders brand, link sections, and subscribes to newsletter", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    expect(screen.getByText("UBuy")).toBeInTheDocument();
    expect(screen.getByText("Company")).toBeInTheDocument();
    expect(screen.getByText("Shop")).toBeInTheDocument();
    expect(screen.getByText("Support")).toBeInTheDocument();

    const input = screen.getByLabelText("Newsletter email");
    await user.type(input, "test@example.com");
    await user.click(screen.getByRole("button", { name: "Subscribe" }));

    expect(toast.success).toHaveBeenCalledWith("Subscribed to UBuy updates!");
    expect(input).toHaveValue("");
  });
});
