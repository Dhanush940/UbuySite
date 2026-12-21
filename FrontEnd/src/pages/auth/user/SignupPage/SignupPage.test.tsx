import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { SignupPage } from "./SignupPage";

const mockRegisterUser = vi.fn();
const mockUseGetUserQuery = vi.fn();

vi.mock("@/store/api/authApi", () => ({
  useRegisterUserMutation: () => [mockRegisterUser, { isLoading: false }],
  useGetUserQuery: () => mockUseGetUserQuery(),
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderSignup(isAuthenticated = false) {
  mockUseGetUserQuery.mockReturnValue({
    data: isAuthenticated ? { _id: "u1", name: "Alice" } : null,
    isLoading: false,
    isFetching: false,
    isError: false,
  });

  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <SignupPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("SignupPage", () => {
  it("validates fields and submits registration", async () => {
    const user = userEvent.setup();
    mockRegisterUser.mockReturnValue({
      unwrap: () => Promise.resolve({ message: "Check your email" }),
    });

    const { container } = renderSignup();
    await user.click(screen.getByRole("button", { name: /Create account/i }));
    expect(mockRegisterUser).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/Full Name/i), "Alice");
    await user.type(screen.getByLabelText(/Email Address/i), "alice@example.com");
    await user.type(screen.getByLabelText(/^Password$/i), "secret123");
    await user.click(screen.getByRole("button", { name: /Create account/i }));
    expect(toast.error).toHaveBeenCalledWith("Please upload a profile avatar.");

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["avatar"], "avatar.png", { type: "image/png" });
    await user.upload(fileInput, file);
    await user.click(screen.getByRole("button", { name: /Create account/i }));

    await vi.waitFor(() => expect(mockRegisterUser).toHaveBeenCalled());
    expect(toast.success).toHaveBeenCalledWith("Check your email");
  });
});
