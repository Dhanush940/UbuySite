import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ActivationPage } from "./ActivationPage";

const mockActivateUser = vi.fn();

vi.mock("@/store/api/authApi", () => ({
  useActivateUserMutation: () => [mockActivateUser],
}));

describe("ActivationPage", () => {
  it("shows success state when activation succeeds", async () => {
    mockActivateUser.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });
    render(
      <MemoryRouter initialEntries={["/activation/valid-tok"]}>
        <Routes>
          <Route path="/activation/:activation_token" element={<ActivationPage />} />
        </Routes>
      </MemoryRouter>
    );
    await waitFor(() =>
      expect(screen.getByText(/activated/i)).toBeInTheDocument()
    );
  });

  it("shows error state when activation fails", async () => {
    mockActivateUser.mockReturnValue({
      unwrap: () => Promise.reject(new Error("Expired")),
    });
    render(
      <MemoryRouter initialEntries={["/activation/bad-tok"]}>
        <Routes>
          <Route path="/activation/:activation_token" element={<ActivationPage />} />
        </Routes>
      </MemoryRouter>
    );
    await waitFor(() =>
      expect(screen.getByText("Activation link expired")).toBeInTheDocument()
    );
  });
});
