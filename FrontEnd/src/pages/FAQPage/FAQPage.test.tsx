import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FAQPage } from "./FAQPage";

describe("FAQPage", () => {
  it("toggles FAQ accordion items on click", async () => {
    const user = userEvent.setup();
    render(<FAQPage />);

    expect(screen.getByText(/accept returns within 30 days/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /How do I track my order\?/i }));
    expect(screen.getByText(/real-time tracking updates/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /How do I track my order\?/i }));
    expect(screen.queryByText(/real-time tracking updates/i)).not.toBeInTheDocument();
  });
});
