import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import { ProductsPage } from "./ProductsPage";

const mockUseGetAllProductsQuery = vi.fn();

vi.mock("@/store/api/catalogApi", () => ({
  useGetAllProductsQuery: () => mockUseGetAllProductsQuery(),
}));

function renderPage(route = "/products") {
  const store = configureStore({
    reducer: { cart: cartReducer, wishlist: wishlistReducer },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <ProductsPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("ProductsPage", () => {
  it("renders loader, filters by category/search, and clears filters", async () => {
    const user = userEvent.setup();
    mockUseGetAllProductsQuery.mockReturnValue({ data: [], isLoading: true });
    renderPage();
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();

    mockUseGetAllProductsQuery.mockReturnValue({
      isLoading: false,
      data: [
        {
          _id: "p1",
          name: "Gaming Laptop",
          description: "Desc",
          category: "Computers",
          discountPrice: 999,
          stock: 5,
          images: [{ url: "https://example.com/1.png" }],
          reviews: [],
          shopId: "s1",
          shop: { _id: "s1", name: "Shop" },
          sold_out: 1,
        },
        {
          _id: "p2",
          name: "Cotton Shirt",
          description: "Desc",
          category: "Clothing",
          discountPrice: 25,
          stock: 5,
          images: [{ url: "https://example.com/2.png" }],
          reviews: [],
          shopId: "s1",
          shop: { _id: "s1", name: "Shop" },
          sold_out: 1,
        },
      ],
    });

    renderPage("/products?category=Computers&search=Laptop");
    expect(screen.getByText("Gaming Laptop")).toBeInTheDocument();
    expect(screen.queryByText("Cotton Shirt")).not.toBeInTheDocument();

    await user.click(screen.getByText("Clear filters"));
    expect(screen.getByText("All Products")).toBeInTheDocument();
  });
});
