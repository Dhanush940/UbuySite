import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@/store/api/baseApi";
import { TrackOrderPage } from "./TrackOrderPage";

const mockUseGetUserOrdersQuery = vi.fn();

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
}));

function renderTrackOrder(id = "ord1") {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[`/user/track/order/${id}`]}>
        <Routes>
          <Route path="/user/track/order/:id" element={<TrackOrderPage />} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("TrackOrderPage", () => {
  it("renders loading, not found, and delivery tracking steps", () => {
    mockUseGetUserOrdersQuery.mockReturnValue({ data: [], isLoading: true });
    renderTrackOrder();
    expect(screen.getByText("Loading tracking information...")).toBeInTheDocument();

    mockUseGetUserOrdersQuery.mockReturnValue({ data: [], isLoading: false });
    renderTrackOrder("missing");
    expect(screen.getByText("Order not found")).toBeInTheDocument();

    mockUseGetUserOrdersQuery.mockReturnValue({
      isLoading: false,
      data: [{ _id: "ord1", status: "On the way", cart: [], totalPrice: 50 }],
    });
    renderTrackOrder("ord1");
    expect(screen.getAllByText("On the way").length).toBeGreaterThan(0);

    mockUseGetUserOrdersQuery.mockReturnValue({
      isLoading: false,
      data: [{ _id: "ord1", status: "Processing refund", cart: [], totalPrice: 50 }],
    });
    renderTrackOrder("ord1");
    expect(screen.getByText("Refund Success")).toBeInTheDocument();
  });
});
