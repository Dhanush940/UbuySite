import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Ratings } from "./Ratings";

describe("Ratings", () => {
  it("renders aria-label with formatted rating", () => {
    render(<Ratings rating={4.5} />);
    expect(screen.getByLabelText("Rated 4.5 out of 5")).toBeInTheDocument();
  });

  it("defaults to 0 when rating is omitted", () => {
    render(<Ratings />);
    expect(screen.getByLabelText("Rated 0.0 out of 5")).toBeInTheDocument();
  });
});
