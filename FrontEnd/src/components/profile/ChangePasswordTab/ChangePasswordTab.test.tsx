import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";
import { ChangePasswordTab } from "./ChangePasswordTab";

const mockUpdatePassword = vi.fn();

vi.mock("@/store/api/userApi", () => ({
  useUpdateUserPasswordMutation: () => [mockUpdatePassword, { isLoading: false }],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("ChangePasswordTab", () => {
  it("submits valid password change and shows success toast", async () => {
    const user = userEvent.setup();
    mockUpdatePassword.mockReturnValue({
      unwrap: () => Promise.resolve({ message: "Password updated!" }),
    });

    render(<ChangePasswordTab />);
    await user.type(screen.getByLabelText(/Old Password/i), "oldpass123");
    await user.type(screen.getByLabelText(/^New Password/i), "newpass123");
    await user.type(screen.getByLabelText(/Confirm New Password/i), "newpass123");
    await user.click(screen.getByRole("button", { name: /Update Password/i }));

    expect(mockUpdatePassword).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalledWith("Password updated!");
  });

  it("shows error toast when password update fails", async () => {
    const user = userEvent.setup();
    mockUpdatePassword.mockReturnValue({
      unwrap: () => Promise.reject({ data: { message: "Wrong password" } }),
    });

    render(<ChangePasswordTab />);
    await user.type(screen.getByLabelText(/Old Password/i), "oldpass123");
    await user.type(screen.getByLabelText(/^New Password/i), "newpass123");
    await user.type(screen.getByLabelText(/Confirm New Password/i), "newpass123");
    await user.click(screen.getByRole("button", { name: /Update Password/i }));

    expect(toast.error).toHaveBeenCalledWith("Wrong password");
  });

  it("shows validation errors when submitting empty fields", async () => {
    mockUpdatePassword.mockClear();
    const user = userEvent.setup();
    render(<ChangePasswordTab />);
    await user.click(screen.getByRole("button", { name: /Update Password/i }));
    expect(mockUpdatePassword).not.toHaveBeenCalled();
  });
});
