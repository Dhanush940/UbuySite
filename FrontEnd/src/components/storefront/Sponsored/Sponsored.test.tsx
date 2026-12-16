import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Sponsored } from "./Sponsored";

describe("Sponsored", () => {
  it("renders all sponsor brand logos", () => {
    render(<Sponsored />);
    expect(screen.getByAltText("Sony")).toBeInTheDocument();
    expect(screen.getByAltText("Dell")).toBeInTheDocument();
    expect(screen.getByAltText("LG")).toBeInTheDocument();
    expect(screen.getByAltText("Apple")).toBeInTheDocument();
    expect(screen.getByAltText("Microsoft")).toBeInTheDocument();
  });
});
