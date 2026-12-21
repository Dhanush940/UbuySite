import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { ShopLoginPage } from "./ShopLoginPage";

const mockLoginShop = vi.fn();
const mockUseGetSellerQuery = vi.fn();

vi.mock("@/store/api/authApi", () => ({
  useLoginShopMutation: () => [mockLoginShop, { isLoading: false }],
  useGetSellerQuery: () => mockUseGetSellerQuery(),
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
    mockUseGetSellerQuery.mockReturnValue({
      data: null,
      isLoading: false,
      isFetching: false,
      isError: false,
    });
    mockLoginShop.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });

    const store = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer },
      middleware: (getDefault) => getDefault().concat(baseApi.middleware),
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

    mockUseGetSellerQuery.mockReturnValue({
      data: { _id: "s1" },
      isLoading: false,
      isFetching: false,
      isError: false,
    });

    const store = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer },
      middleware: (getDefault) => getDefault().concat(baseApi.middleware),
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

    mockUseGetSellerQuery.mockReturnValue({
      data: null,
      isLoading: false,
      isFetching: false,
      isError: false,
    });
    const store2 = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer },
      middleware: (getDefault) => getDefault().concat(baseApi.middleware),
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
