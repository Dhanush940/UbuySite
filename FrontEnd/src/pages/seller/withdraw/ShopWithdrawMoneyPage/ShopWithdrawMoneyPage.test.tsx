import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import authReducer from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { ShopWithdrawMoneyPage } from "./ShopWithdrawMoneyPage";

const mockUpdatePaymentMethods = vi.fn();
const mockDeleteWithdrawMethod = vi.fn();
const mockCreateWithdrawRequest = vi.fn();

vi.mock("@/store/api/sellerApi", () => ({
  useUpdatePaymentMethodsMutation: () => [mockUpdatePaymentMethods, { isLoading: false }],
  useDeleteWithdrawMethodMutation: () => [mockDeleteWithdrawMethod],
  useCreateWithdrawRequestMutation: () => [mockCreateWithdrawRequest, { isLoading: false }],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderPage(withdrawMethod?: Record<string, string>) {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer, auth: authReducer },
    preloadedState: {
      auth: {
        user: null,
        isAuthenticated: false,
        userLoading: false,
        seller: {
          _id: "s1",
          name: "Tech Shop",
          availableBalance: 200,
          withdrawMethod,
        } as never,
        isSeller: true,
        sellerLoading: false,
      },
    },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <ShopWithdrawMoneyPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("ShopWithdrawMoneyPage", () => {
  it("renders balance and submits withdraw request when method exists", async () => {
    const user = userEvent.setup();
    mockCreateWithdrawRequest.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });
    mockDeleteWithdrawMethod.mockReturnValue({
      unwrap: () => Promise.resolve({ seller: { _id: "s1", availableBalance: 200 } }),
    });

    renderPage({
      bankName: "Chase",
      bankCountry: "US",
      bankAccountNumber: "12345678",
      bankHolderName: "Alice",
    });

    expect(screen.getByText("$200.00")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Withdraw$/i }));
    expect(mockCreateWithdrawRequest).toHaveBeenCalledWith({ amount: 50 });
    expect(toast.success).toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(mockDeleteWithdrawMethod).toHaveBeenCalled();
  });
});
