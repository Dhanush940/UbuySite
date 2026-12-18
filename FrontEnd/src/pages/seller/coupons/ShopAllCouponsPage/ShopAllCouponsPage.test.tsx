import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import authReducer from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { ShopAllCouponsPage } from "./ShopAllCouponsPage";

const mockUseGetShopCouponsQuery = vi.fn();
const mockCreateCoupon = vi.fn();
const mockDeleteCoupon = vi.fn();

vi.mock("@/store/api/sellerApi", () => ({
  useGetShopCouponsQuery: (...args: unknown[]) => mockUseGetShopCouponsQuery(...args),
  useCreateCouponCodeMutation: () => [mockCreateCoupon, { isLoading: false }],
  useDeleteCouponCodeMutation: () => [mockDeleteCoupon],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderPage() {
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
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <ShopAllCouponsPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("ShopAllCouponsPage", () => {
  it("renders coupons, deletes a coupon, and opens create dialog", async () => {
    const user = userEvent.setup();
    mockDeleteCoupon.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });
    mockUseGetShopCouponsQuery.mockReturnValue({
      isLoading: false,
      data: [{ _id: "c1", name: "SAVE20", value: 20, minAmount: 50, maxAmount: 100 }],
    });

    renderPage();
    expect(screen.getByText("SAVE20")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(mockDeleteCoupon).toHaveBeenCalledWith("c1");
    expect(toast.success).toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: /Create Coupon/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
