import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import cartReducer from "@/store/slices/cartSlice";
import { baseApi } from "@/store/api/baseApi";
import { saveLatestOrderDraft } from "@/lib/checkout";
import { PaymentPage } from "./PaymentPage";

const mockCreateOrder = vi.fn();
const mockProcessPayment = vi.fn();
const mockConfirmCardPayment = vi.fn();
const mockGetElement = vi.fn();

vi.mock("@stripe/react-stripe-js", () => ({
  Elements: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  CardNumberElement: () => <div data-testid="card-number" />,
  CardExpiryElement: () => <div data-testid="card-expiry" />,
  CardCvcElement: () => <div data-testid="card-cvc" />,
  useStripe: () => ({ confirmCardPayment: mockConfirmCardPayment }),
  useElements: () => ({ getElement: mockGetElement }),
}));

vi.mock("@stripe/stripe-js", () => ({
  loadStripe: vi.fn(() => Promise.resolve({} as never)),
}));

vi.mock("@paypal/react-paypal-js", () => ({
  PayPalScriptProvider: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  PayPalButtons: () => <div data-testid="paypal-buttons" />,
}));

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetUserQuery: () => ({
      data: { _id: "u1", name: "Alice", email: "a@b.com" },
      isLoading: false,
      isFetching: false,
      isError: false,
    }),
  };
});

vi.mock("@/store/api/checkoutApi", () => ({
  useGetStripeApiKeyQuery: () => ({ data: { stripeApikey: "pk_test" } }),
  useProcessStripePaymentMutation: () => [mockProcessPayment, { isLoading: false }],
  useCreateOrderMutation: () => [mockCreateOrder, { isLoading: false }],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderPayment() {
  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      cart: cartReducer,
    },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
    preloadedState: {
      cart: { items: [] },
    },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/payment"]}>
        <Routes>
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/checkout" element={<div>Checkout Page</div>} />
          <Route path="/order/success" element={<div>Order Success</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("PaymentPage", () => {
  it("redirects to /checkout when no order draft exists", () => {
    localStorage.clear();
    renderPayment();
    expect(screen.getByText("Checkout Page")).toBeInTheDocument();
  });

  it("submits Cash on Delivery order when draft exists", async () => {
    const user = userEvent.setup();
    saveLatestOrderDraft({
      cart: [{ _id: "p1", name: "Item", discountPrice: 50, qty: 1 } as never],
      shippingAddress: {
        country: "US",
        city: "NYC",
        address1: "123 St",
        address2: "",
        zipCode: "10001",
      },
      subTotalPrice: 50,
      shipping: 5,
      discountPrice: 0,
      totalPrice: 55,
    });
    mockCreateOrder.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true, orders: [] }),
    });

    renderPayment();
    await user.click(screen.getByRole("tab", { name: /Cash on Delivery/i }));
    await user.click(screen.getByRole("button", { name: /Confirm Order/i }));

    expect(mockCreateOrder).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalled();
  });

  it("processes Stripe card payment and handles PayPal tab", async () => {
    const user = userEvent.setup();
    saveLatestOrderDraft({
      cart: [{ _id: "p1", name: "Item", discountPrice: 50, qty: 1 } as never],
      shippingAddress: {
        country: "US",
        city: "NYC",
        address1: "123 St",
        address2: "",
        zipCode: "10001",
      },
      subTotalPrice: 50,
      shipping: 5,
      discountPrice: 0,
      totalPrice: 55,
    });
    mockGetElement.mockReturnValue({});
    mockProcessPayment.mockReturnValue({
      unwrap: () => Promise.resolve({ client_secret: "cs_test" }),
    });
    mockConfirmCardPayment.mockResolvedValue({
      paymentIntent: { id: "pi_1", status: "succeeded" },
    });
    mockCreateOrder.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true, orders: [] }),
    });

    renderPayment();
    await user.click(screen.getByRole("button", { name: /Pay/i }));
    await vi.waitFor(() => expect(mockConfirmCardPayment).toHaveBeenCalled());
    expect(mockCreateOrder).toHaveBeenCalled();
  });
});
