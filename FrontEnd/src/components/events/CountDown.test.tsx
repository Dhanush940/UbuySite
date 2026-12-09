import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CountDown } from "./CountDown";

describe("CountDown", () => {
  it("renders Time's Up for past dates", () => {
    render(<CountDown finishDate="2020-01-01T00:00:00.000Z" />);
    expect(screen.getByText(/time's up/i)).toBeInTheDocument();
  });

  it("renders remaining time units for future dates", () => {
    const future = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();
    render(<CountDown finishDate={future} />);
    expect(screen.getByText(/^\d+d$/)).toBeInTheDocument();
    expect(screen.getByText(/^\d+h$/)).toBeInTheDocument();
  });
});
