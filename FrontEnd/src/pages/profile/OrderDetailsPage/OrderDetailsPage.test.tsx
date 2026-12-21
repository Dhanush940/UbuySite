import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { OrderDetailsPage } from "./OrderDetailsPage";

const mockUseGetUserOrdersQuery = vi.fn();
const mockRequestRefund = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetUserQuery: () => ({
      data: { _id: "u1", name: "Alice" },
      isLoading: false,
      isFetching: false,
      isError: false,
    }),
  };
});

vi.mock("@/store/api/ordersApi", () => ({
  useGetUserOrdersQuery: (...args: unknown[]) => mockUseGetUserOrdersQuery(...args),
  useRequestOrderRefundMutation: () => [mockRequestRefund, { isLoading: false }],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderOrderDetails(id = "ord1") {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[`/user/order/${id}`]}>
        <Routes>
          <Route path="/user/order/:id" element={<OrderDetailsPage />} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("OrderDetailsPage", () => {
  it("renders loading, not found, and order details with refund action", async () => {
    const user = userEvent.setup();
    mockUseGetUserOrdersQuery.mockReturnValue({ data: [], isLoading: true });
    renderOrderDetails();
    expect(screen.getByText("Loading order details...")).toBeInTheDocument();

    mockUseGetUserOrdersQuery.mockReturnValue({ data: [], isLoading: false });
    renderOrderDetails("missing");
    expect(screen.getByText(/Order not found/i)).toBeInTheDocument();

    mockRequestRefund.mockReturnValue({
      unwrap: () => Promise.resolve({ message: "Refund requested" }),
    });
    mockUseGetUserOrdersQuery.mockReturnValue({
      isLoading: false,
      data: [
        {
          _id: "ord1",
          status: "Delivered",
          totalPrice: 120,
          createdAt: "2026-01-01T00:00:00Z",
          cart: [
            {
              _id: "p1",
              name: "Widget",
              discountPrice: 60,
              qty: 2,
              images: [{ url: "https://example.com/w.png" }],
            },
          ],
          shippingAddress: {
            address1: "123 St",
            city: "NYC",
            country: "US",
          },
          paymentInfo: { status: "Succeeded" },
        },
      ],
    });
    renderOrderDetails("ord1");
    expect(screen.getByText("Widget")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Request Refund/i }));
    expect(mockRequestRefund).toHaveBeenCalledWith({ orderId: "ord1" });
    expect(toast.success).toHaveBeenCalledWith("Refund requested");
  });
});
