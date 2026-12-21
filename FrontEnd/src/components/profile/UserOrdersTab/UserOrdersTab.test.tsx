import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@/store/api/baseApi";
import { UserOrdersTab } from "./UserOrdersTab";

const mockUseGetUserOrdersQuery = vi.fn();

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

vi.mock("@/store/api/ordersApi", () => ({
  useGetUserOrdersQuery: (...args: unknown[]) => mockUseGetUserOrdersQuery(...args),
}));

function renderOrdersTab(refundsOnly = false) {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <UserOrdersTab refundsOnly={refundsOnly} />
      </MemoryRouter>
    </Provider>
  );
}

describe("UserOrdersTab", () => {
  it("renders loading state", () => {
    mockUseGetUserOrdersQuery.mockReturnValue({ data: [], isLoading: true });
    renderOrdersTab();
    expect(screen.getByText("Loading orders...")).toBeInTheDocument();
  });

  it("renders empty state when no orders", () => {
    mockUseGetUserOrdersQuery.mockReturnValue({ data: [], isLoading: false });
    renderOrdersTab();
    expect(screen.getByText("My Orders")).toBeInTheDocument();
  });

  it("renders orders and filters refunds when refundsOnly is true", () => {
    mockUseGetUserOrdersQuery.mockReturnValue({
      isLoading: false,
      data: [
        { _id: "ord1", status: "Delivered", totalPrice: 50, cart: [{ _id: "1" }] },
        { _id: "ord2", status: "Processing refund", totalPrice: 30, cart: [{ _id: "2" }] },
      ],
    });
    renderOrdersTab(true);
    expect(screen.getByText("Refunds")).toBeInTheDocument();
    expect(screen.queryByText("Delivered")).not.toBeInTheDocument();
    expect(screen.getByText("Processing refund")).toBeInTheDocument();
  });
});
