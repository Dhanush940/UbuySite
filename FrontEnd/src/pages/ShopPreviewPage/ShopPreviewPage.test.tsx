import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import { ShopPreviewPage } from "./ShopPreviewPage";

const mockUseGetShopInfoQuery = vi.fn();
const mockUseGetShopProductsQuery = vi.fn();
const mockUseGetShopEventsQuery = vi.fn();

vi.mock("@/store/api/catalogApi", () => ({
  useGetShopInfoQuery: (...args: unknown[]) => mockUseGetShopInfoQuery(...args),
  useGetShopProductsQuery: (...args: unknown[]) => mockUseGetShopProductsQuery(...args),
  useGetShopEventsQuery: (...args: unknown[]) => mockUseGetShopEventsQuery(...args),
}));

function renderPage() {
  const store = configureStore({
    reducer: { cart: cartReducer, wishlist: wishlistReducer },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/shop/preview/s1"]}>
        <Routes>
          <Route path="/shop/preview/:id" element={<ShopPreviewPage />} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("ShopPreviewPage", () => {
  it("renders loader, not found state, and shop preview", async () => {
    mockUseGetShopInfoQuery.mockReturnValue({ data: undefined, isLoading: true });
    mockUseGetShopProductsQuery.mockReturnValue({ data: [], isLoading: false });
    mockUseGetShopEventsQuery.mockReturnValue({ data: [], isLoading: false });
    renderPage();
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();

    mockUseGetShopInfoQuery.mockReturnValue({ data: undefined, isLoading: false });
    renderPage();
    expect(screen.getByText("Shop not found.")).toBeInTheDocument();

    mockUseGetShopInfoQuery.mockReturnValue({
      isLoading: false,
      data: {
        _id: "s1",
        name: "Gadget World",
        address: "123 St",
        phoneNumber: "555-1234",
        avatar: { url: "" },
      },
    });
    mockUseGetShopProductsQuery.mockReturnValue({
      isLoading: false,
      data: [
        {
          _id: "p1",
          name: "Shop Gadget",
          description: "Desc",
          category: "Electronics",
          discountPrice: 50,
          stock: 5,
          images: [{ url: "https://example.com/1.png" }],
          reviews: [{ _id: "r1", rating: 5, comment: "Awesome!", user: { name: "Bob", avatar: { url: "" } } }],
          shopId: "s1",
          shop: { _id: "s1", name: "Gadget World" },
          sold_out: 1,
        },
      ],
    });
    mockUseGetShopEventsQuery.mockReturnValue({
      isLoading: false,
      data: [
        {
          _id: "e1",
          name: "Shop Flash Deal",
          description: "Desc",
          category: "Electronics",
          discountPrice: 30,
          stock: 3,
          images: [{ url: "https://example.com/e.png" }],
          shopId: "s1",
          shop: { _id: "s1", name: "Gadget World" },
          sold_out: 0,
        },
      ],
    });
    const user = userEvent.setup();
    renderPage();
    expect(screen.getAllByText("Gadget World").length).toBeGreaterThan(0);
    expect(screen.getByText("Shop Gadget")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Running Events/i }));
    expect(screen.getByText("Shop Flash Deal")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Shop Reviews/i }));
    expect(screen.getByText("Awesome!")).toBeInTheDocument();
  });
});
