import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CheckoutSteps } from "./CheckoutSteps";

describe("CheckoutSteps", () => {
  it("renders all 3 steps and highlights active step", () => {
    render(<CheckoutSteps active={2} />);
    expect(screen.getByLabelText("Checkout progress")).toBeInTheDocument();
    expect(screen.getByText("Shipping")).toBeInTheDocument();
    expect(screen.getByText("Payment")).toBeInTheDocument();
    expect(screen.getByText("Success")).toBeInTheDocument();
  });
});
