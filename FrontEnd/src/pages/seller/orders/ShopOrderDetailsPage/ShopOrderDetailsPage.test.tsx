import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { ShopOrderDetailsPage } from "./ShopOrderDetailsPage";

const mockUseGetSellerOrdersQuery = vi.fn();
const mockUpdateStatus = vi.fn();
const mockApproveRefund = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetSellerQuery: () => ({
      data: { _id: "s1" },
      isLoading: false,
      isFetching: false,
      isError: false,
    }),
  };
});

vi.mock("@/store/api/sellerApi", () => ({
  useGetSellerOrdersQuery: (...args: unknown[]) => mockUseGetSellerOrdersQuery(...args),
  useUpdateOrderStatusMutation: () => [mockUpdateStatus, { isLoading: false }],
  useApproveOrderRefundMutation: () => [mockApproveRefund, { isLoading: false }],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderPage(id = "ord1") {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[`/order/${id}`]}>
        <Routes>
          <Route path="/order/:id" element={<ShopOrderDetailsPage />} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("ShopOrderDetailsPage", () => {
  it("renders loading, not found, and order details with status update", async () => {
    const user = userEvent.setup();
    mockUseGetSellerOrdersQuery.mockReturnValue({ data: [], isLoading: true });
    renderPage();
    expect(screen.getByText("Loading order...")).toBeInTheDocument();

    mockUseGetSellerOrdersQuery.mockReturnValue({ data: [], isLoading: false });
    renderPage("missing");
    expect(screen.getByText(/Order not found/i)).toBeInTheDocument();

    mockUpdateStatus.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });
    mockUseGetSellerOrdersQuery.mockReturnValue({
      isLoading: false,
      data: [
        {
          _id: "ord1",
          status: "Processing",
          totalPrice: 120,
          createdAt: "2026-01-01T00:00:00Z",
          cart: [{ _id: "p1", name: "Speaker", discountPrice: 60, qty: 2, images: [{ url: "" }] }],
          shippingAddress: { address1: "123 St", city: "NYC", country: "US" },
          paymentInfo: { status: "Succeeded" },
        },
      ],
    });
    renderPage("ord1");
    expect(screen.getByText("Speaker")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Update Status/i }));
    expect(mockUpdateStatus).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalled();
  });
});
