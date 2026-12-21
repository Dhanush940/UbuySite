import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { baseApi } from "@/store/api/baseApi";
import cartReducer from "@/store/slices/cartSlice";
import type { CartItem } from "@/types";
import { CheckoutPage } from "./CheckoutPage";

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetUserQuery: () => ({
      data: {
        _id: "u1",
        name: "Jane Doe",
        email: "jane@example.com",
        role: "user",
        avatar: { url: "" },
        addresses: [],
      },
      isLoading: false,
      isFetching: false,
      isError: false,
    }),
  };
});

const sampleItem: CartItem = {
  _id: "p1",
  name: "Mechanical Keyboard",
  description: "Tactile",
  category: "Electronics",
  discountPrice: 120,
  stock: 10,
  images: [{ url: "" }],
  reviews: [],
  shopId: "s1",
  shop: {
    _id: "s1",
    name: "Tech Shop",
    email: "shop@example.com",
    address: "123 St",
    phoneNumber: "123",
    zipCode: "100",
    role: "Seller",
    avatar: { url: "" },
    availableBalance: 0,
  },
  sold_out: 0,
  qty: 1,
};

function renderCheckout(items: CartItem[] = [sampleItem]) {
  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      cart: cartReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
    preloadedState: {
      cart: { items },
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <CheckoutPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("CheckoutPage", () => {
  it("shows validation errors when submitting empty shipping form", async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByRole("button", { name: /go to payment/i }));

    expect(await screen.findByText(/please select a country/i)).toBeInTheDocument();
    expect(screen.getByText(/street address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/valid zip\/postal code is required/i)).toBeInTheDocument();
  });

  it("displays order summary totals", () => {
    renderCheckout();
    expect(screen.getByText("$120.00")).toBeInTheDocument();
    expect(screen.getByText("$12.00")).toBeInTheDocument();
    expect(screen.getByText("$132.00")).toBeInTheDocument();
  });

  it("shows empty cart message when cart is empty and handles coupon input", async () => {
    const user = userEvent.setup();
    renderCheckout([]);
    expect(screen.getByText(/cart is empty/i)).toBeInTheDocument();

    renderCheckout();
    const couponInput = screen.getByPlaceholderText(/coupon code/i);
    await user.type(couponInput, "SAVE10");
    await user.click(screen.getByRole("button", { name: /Apply/i }));
  });
});
