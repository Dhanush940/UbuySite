import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { SellerDashboardLayout } from "./SellerDashboardLayout";

describe("SellerDashboardLayout", () => {
  it("renders title, description, actions, navigation items, and children", () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <SellerDashboardLayout
          title="Overview"
          description="Manage your shop"
          actions={<button type="button">Add Item</button>}
        >
          <div>Dashboard Body</div>
        </SellerDashboardLayout>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Overview" })).toBeInTheDocument();
    expect(screen.getByText("Manage your shop")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add Item" })).toBeInTheDocument();
    expect(screen.getByText("Dashboard Body")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "All Orders" })).toBeInTheDocument();
  });
});
