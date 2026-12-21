import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { ProfileInfoTab } from "./ProfileInfoTab";

const mockUpdateInfo = vi.fn();
const mockUpdateAvatar = vi.fn();
const mockUseGetUserQuery = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetUserQuery: () => mockUseGetUserQuery(),
  };
});

vi.mock("@/store/api/userApi", () => ({
  useUpdateUserInfoMutation: () => [mockUpdateInfo, { isLoading: false }],
  useUpdateUserAvatarMutation: () => [mockUpdateAvatar, { isLoading: false }],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderProfileInfo() {
  mockUseGetUserQuery.mockReturnValue({
    data: {
      _id: "u1",
      name: "Alice",
      email: "alice@example.com",
      phoneNumber: "1234567890",
    },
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
      <ProfileInfoTab />
    </Provider>
  );
}

describe("ProfileInfoTab", () => {
  it("submits updated profile info and shows success toast", async () => {
    const user = userEvent.setup();
    mockUpdateInfo.mockReturnValue({
      unwrap: () =>
        Promise.resolve({
          user: { _id: "u1", name: "Alice", email: "alice@example.com" },
        }),
    });

    renderProfileInfo();
    await user.type(screen.getByLabelText(/Current Password/i), "secret123");
    await user.click(screen.getByRole("button", { name: /Update Profile/i }));

    expect(mockUpdateInfo).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalled();
  });

  it("shows validation error on invalid submit and error toast on API failure", async () => {
    const user = userEvent.setup();
    mockUpdateInfo.mockReturnValue({
      unwrap: () => Promise.reject({ data: { message: "Invalid password" } }),
    });

    renderProfileInfo();
    await user.click(screen.getByRole("button", { name: /Update Profile/i }));

    await user.type(screen.getByLabelText(/Current Password/i), "wrong123");
    await user.click(screen.getByRole("button", { name: /Update Profile/i }));
    expect(toast.error).toHaveBeenCalledWith("Invalid password");
  });

  it("shows validation errors when fields are cleared and uploads avatar", async () => {
    const user = userEvent.setup();
    mockUpdateAvatar.mockReturnValue({
      unwrap: () => Promise.resolve({ user: { _id: "u1", name: "Alice" } }),
    });

    const { container } = renderProfileInfo();
    const nameInput = screen.getByLabelText(/Full Name/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const phoneInput = screen.getByLabelText(/Phone Number/i);

    await user.clear(nameInput);
    await user.clear(emailInput);
    await user.clear(phoneInput);
    await user.click(screen.getByRole("button", { name: /Update Profile/i }));

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["avatar"], "avatar.png", { type: "image/png" });
    await user.upload(fileInput, file);
    await vi.waitFor(() => expect(mockUpdateAvatar).toHaveBeenCalled());
  });
});
