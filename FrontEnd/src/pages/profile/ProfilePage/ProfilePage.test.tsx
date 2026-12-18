import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import authReducer from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { ProfilePage } from "./ProfilePage";

const mockLogoutUser = vi.fn();

vi.mock("@/store/api/authApi", () => ({
  useLogoutUserMutation: () => [mockLogoutUser, { isLoading: false }],
}));

vi.mock("@/store/api/ordersApi", () => ({
  useGetUserOrdersQuery: () => ({ data: [], isLoading: false }),
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderProfile() {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer, auth: authReducer },
    preloadedState: {
      auth: {
        user: { _id: "u1", name: "Alice", email: "a@b.com", role: "Admin" } as never,
        isAuthenticated: true,
        userLoading: false,
        seller: null,
        isSeller: false,
        sellerLoading: false,
      },
    },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/profile"]}>
        <Routes>
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("ProfilePage", () => {
  it("renders account tabs and logs out on button click", async () => {
    const user = userEvent.setup();
    mockLogoutUser.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });

    renderProfile();
    expect(screen.getByRole("heading", { name: "My Account" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /log\s*out/i }));
    expect(mockLogoutUser).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalledWith("Logged out successfully");
  });
});
