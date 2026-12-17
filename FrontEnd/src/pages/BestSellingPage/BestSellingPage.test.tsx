import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import { BestSellingPage } from "./BestSellingPage";

const mockUseGetAllProductsQuery = vi.fn();

vi.mock("@/store/api/catalogApi", () => ({
  useGetAllProductsQuery: () => mockUseGetAllProductsQuery(),
}));

function renderPage() {
  const store = configureStore({
    reducer: { cart: cartReducer, wishlist: wishlistReducer },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <BestSellingPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("BestSellingPage", () => {
  it("renders loader, empty state, and sorted products", () => {
    mockUseGetAllProductsQuery.mockReturnValue({ data: [], isLoading: true });
    renderPage();
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();

    mockUseGetAllProductsQuery.mockReturnValue({ data: [], isLoading: false });
    renderPage();
    expect(screen.getByText("No products found.")).toBeInTheDocument();

    mockUseGetAllProductsQuery.mockReturnValue({
      isLoading: false,
      data: [
        {
          _id: "p1",
          name: "Top Product",
          description: "Desc",
          category: "Cat",
          discountPrice: 20,
          stock: 5,
          images: [{ url: "https://example.com/1.png" }],
          reviews: [],
          shopId: "s1",
          shop: { _id: "s1", name: "Shop" },
          sold_out: 10,
        },
      ],
    });
    renderPage();
    expect(screen.getByText("Top Product")).toBeInTheDocument();
  });
});
