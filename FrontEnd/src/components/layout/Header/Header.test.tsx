import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { baseApi } from "@/store/api/baseApi";
import { Header } from "./Header";

const mockUseGetUserQuery = vi.fn();
const mockUseGetSellerQuery = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetUserQuery: () => mockUseGetUserQuery(),
    useGetSellerQuery: () => mockUseGetSellerQuery(),
  };
});

function renderHeader(
  preloadedAuth: {
    user?: unknown;
    isAuthenticated?: boolean;
    isSeller?: boolean;
  } = {}
) {
  mockUseGetUserQuery.mockReturnValue({
    data: preloadedAuth.user ?? (preloadedAuth.isAuthenticated ? { _id: "u1", name: "User" } : null),
    isLoading: false,
    isFetching: false,
    isError: false,
  });
  mockUseGetSellerQuery.mockReturnValue({
    data: preloadedAuth.isSeller ? { _id: "s1", name: "Shop" } : null,
    isLoading: false,
    isFetching: false,
    isError: false,
  });

  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Header cartCount={3} wishlistCount={2} />
      </MemoryRouter>
    </Provider>
  );
}

describe("Header", () => {
  beforeEach(() => {
    mockUseGetUserQuery.mockReset();
    mockUseGetSellerQuery.mockReset();
  });

  it("renders brand logo, navigation links, and cart/wishlist counts", () => {
    renderHeader();
    expect(screen.getByText("UBuy")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Products" })).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /become seller/i })
    ).toBeInTheDocument();
  });

  it("shows Dashboard link when seller is authenticated", () => {
    renderHeader({ isSeller: true });
    expect(
      screen.getByRole("link", { name: /dashboard/i })
    ).toBeInTheDocument();
  });

  it("handles search submission, drawer toggles, and mobile menu", async () => {
    const user = userEvent.setup();
    renderHeader({ isAuthenticated: true, user: { _id: "u1", name: "Alice" } });

    const searchInput = screen.getByPlaceholderText(/search products/i);
    await user.type(searchInput, "laptop{enter}");

    const wishlistBtn = screen.getByRole("button", { name: /wishlist/i });
    await user.click(wishlistBtn);
    await user.click(screen.getByRole("button", { name: "Close" }));

    const cartBtn = screen.getByRole("button", { name: /cart/i });
    await user.click(cartBtn);
    await user.click(screen.getByRole("button", { name: "Close" }));

    const menuBtn = screen.getByRole("button", { name: /open menu/i });
    await user.click(menuBtn);
  });
});
