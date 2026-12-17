import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { SellerActivationPage } from "./SellerActivationPage";

const mockActivateShop = vi.fn();

vi.mock("@/store/api/authApi", () => ({
  useActivateShopMutation: () => [mockActivateShop],
}));

describe("SellerActivationPage", () => {
  it("shows success state when seller activation succeeds", async () => {
    mockActivateShop.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });
    render(
      <MemoryRouter initialEntries={["/seller/activation/valid-tok"]}>
        <Routes>
          <Route
            path="/seller/activation/:activation_token"
            element={<SellerActivationPage />}
          />
        </Routes>
      </MemoryRouter>
    );
    await waitFor(() =>
      expect(screen.getByText(/activated/i)).toBeInTheDocument()
    );
  });

  it("shows error state when seller activation fails", async () => {
    mockActivateShop.mockReturnValue({
      unwrap: () => Promise.reject(new Error("Expired")),
    });
    render(
      <MemoryRouter initialEntries={["/seller/activation/bad-tok"]}>
        <Routes>
          <Route
            path="/seller/activation/:activation_token"
            element={<SellerActivationPage />}
          />
        </Routes>
      </MemoryRouter>
    );
    await waitFor(() =>
      expect(screen.getByText("Activation link expired")).toBeInTheDocument()
    );
  });
});
