import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@/store/api/baseApi";
import { ShopAllOrdersPage } from "./ShopAllOrdersPage";

const mockUseGetSellerOrdersQuery = vi.fn();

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
}));

function renderPage() {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <ShopAllOrdersPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("ShopAllOrdersPage", () => {
  it("renders loading, empty, and orders table", () => {
    mockUseGetSellerOrdersQuery.mockReturnValue({ data: [], isLoading: true });
    renderPage();
    expect(screen.getByText("Loading orders...")).toBeInTheDocument();

    mockUseGetSellerOrdersQuery.mockReturnValue({ data: [], isLoading: false });
    renderPage();
    expect(screen.getByText("No orders found.")).toBeInTheDocument();

    mockUseGetSellerOrdersQuery.mockReturnValue({
      isLoading: false,
      data: [{ _id: "ord1", status: "Shipped", totalPrice: 75, cart: [{ _id: "1" }] }],
    });
    renderPage();
    expect(screen.getByText("Shipped")).toBeInTheDocument();
  });
});
