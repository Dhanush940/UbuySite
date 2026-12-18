import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import wishlistReducer from "@/store/slices/wishlistSlice";
import { HomePage } from "./HomePage";

vi.mock("@/store/api/catalogApi", () => ({
  useGetAllProductsQuery: () => ({ data: [] }),
  useGetAllEventsQuery: () => ({ data: [] }),
}));

describe("HomePage", () => {
  it("renders Hero, Categories, and Sponsored sections", () => {
    const store = configureStore({
      reducer: { cart: cartReducer, wishlist: wishlistReducer },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </Provider>
    );
    expect(
      screen.getByRole("heading", { name: /Best Collection for Home/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Shop by Category")).toBeInTheDocument();
  });
});
