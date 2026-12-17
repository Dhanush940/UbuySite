import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import { ProductDetailsPage } from "./ProductDetailsPage";

const mockUseGetAllProductsQuery = vi.fn();
const mockUseGetAllEventsQuery = vi.fn();

vi.mock("@/store/api/catalogApi", () => ({
  useGetAllProductsQuery: () => mockUseGetAllProductsQuery(),
  useGetAllEventsQuery: () => mockUseGetAllEventsQuery(),
  useGetShopProductsQuery: () => ({ data: [] }),
}));

function renderPage(route = "/product/p1") {
  const store = configureStore({
    reducer: { cart: cartReducer, wishlist: wishlistReducer },
  });
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>
          <Routes>
            <Route path="/product/:id" element={<ProductDetailsPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    ),
  };
}

describe("ProductDetailsPage", () => {
  it("renders loader, not found state, and product details with cart/wishlist actions", async () => {
    const user = userEvent.setup();
    mockUseGetAllProductsQuery.mockReturnValue({ data: [], isLoading: true });
    mockUseGetAllEventsQuery.mockReturnValue({ data: [], isLoading: false });
    renderPage();
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();

    mockUseGetAllProductsQuery.mockReturnValue({ data: [], isLoading: false });
    renderPage("/product/missing");
    expect(screen.getByText(/not found/i)).toBeInTheDocument();

    mockUseGetAllProductsQuery.mockReturnValue({
      isLoading: false,
      data: [
        {
          _id: "p1",
          name: "Studio Monitor",
          description: "Clear audio",
          category: "Electronics",
          discountPrice: 250,
          stock: 4,
          images: [{ url: "https://example.com/m.png" }],
          reviews: [],
          shopId: "s1",
          shop: { _id: "s1", name: "Audio Store", avatar: { url: "" } },
          sold_out: 2,
        },
      ],
    });
    const { store } = renderPage("/product/p1");
    expect(screen.getByText("Studio Monitor")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Increase quantity/i }));
    await user.click(screen.getByRole("button", { name: /Decrease quantity/i }));

    const wishlistBtn = screen.getByRole("button", { name: /wishlist/i });
    await user.click(wishlistBtn);
    expect(store.getState().wishlist.items).toHaveLength(1);
    await user.click(wishlistBtn);
    expect(store.getState().wishlist.items).toHaveLength(0);

    await user.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(store.getState().cart.items).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: /add to cart/i }));
  });
});
