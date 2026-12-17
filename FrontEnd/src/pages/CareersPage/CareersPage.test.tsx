import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";
import { CareersPage } from "./CareersPage";

vi.mock("sonner", () => ({
  toast: {
    info: vi.fn(),
    success: vi.fn(),
  },
}));

describe("CareersPage", () => {
  it("renders open roles and handles apply button click", async () => {
    const user = userEvent.setup();
    render(<CareersPage />);

    expect(
      screen.getByText("Senior Frontend Engineer (React / TypeScript)")
    ).toBeInTheDocument();
    const applyButtons = screen.getAllByRole("button", { name: /Apply/i });
    await user.click(applyButtons[0]);
    expect(toast.info).toHaveBeenCalled();
  });
});
