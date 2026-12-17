import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import authReducer from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { ShopLoginPage } from "./ShopLoginPage";

const mockLoginShop = vi.fn();

vi.mock("@/store/api/authApi", () => ({
  useLoginShopMutation: () => [mockLoginShop, { isLoading: false }],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("ShopLoginPage", () => {
  it("validates fields and submits shop login", async () => {
    const user = userEvent.setup();
    mockLoginShop.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });

    const store = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer, auth: authReducer },
    });

    render(
      <Provider store={store}>
        <MemoryRouter>
          <ShopLoginPage />
        </MemoryRouter>
      </Provider>
    );

    await user.click(screen.getByRole("button", { name: /Sign in/i }));
    expect(mockLoginShop).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/Email/i), "shop@example.com");
    await user.type(screen.getByLabelText(/^Password$/i), "secret123");
    await user.click(screen.getByRole("button", { name: /Sign in/i }));

    expect(mockLoginShop).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalled();
  });

  it("shows error toast on failed login and redirects when already seller", async () => {
    const user = userEvent.setup();
    mockLoginShop.mockReturnValue({
      unwrap: () => Promise.reject({ data: { message: "Invalid credentials" } }),
    });

    const store = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer, auth: authReducer },
      preloadedState: {
        auth: {
          user: null,
          isAuthenticated: false,
          userLoading: false,
          seller: { _id: "s1" } as never,
          isSeller: true,
          sellerLoading: false,
        },
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={["/shop-login"]}>
          <Routes>
            <Route path="/shop-login" element={<ShopLoginPage />} />
            <Route path="/dashboard" element={<div>Seller Dashboard</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText("Seller Dashboard")).toBeInTheDocument();

    const store2 = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer, auth: authReducer },
    });
    render(
      <Provider store={store2}>
        <MemoryRouter>
          <ShopLoginPage />
        </MemoryRouter>
      </Provider>
    );
    await user.type(screen.getByLabelText(/Email/i), "shop@example.com");
    await user.type(screen.getByLabelText(/^Password$/i), "secret123");
    await user.click(screen.getByRole("button", { name: /Sign in/i }));
    expect(toast.error).toHaveBeenCalledWith("Invalid credentials");
  });
});
