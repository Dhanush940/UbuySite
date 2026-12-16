import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import cartReducer from "@/store/slices/cartSlice";
import type { EventItem } from "@/types";
import { EventCard } from "./EventCard";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const sampleEvent: EventItem = {
  _id: "e1",
  name: "Flash Sale Headphones",
  description: "Limited time offer",
  category: "Electronics",
  discountPrice: 99,
  originalPrice: 149,
  stock: 10,
  images: [{ url: "https://example.com/hp.png" }],
  shopId: "s1",
  shop: {
    _id: "s1",
    name: "Audio Shop",
    email: "a@example.com",
    address: "123 St",
    phoneNumber: "123",
    zipCode: "100",
    role: "Seller",
    avatar: { url: "" },
    availableBalance: 0,
  },
  sold_out: 2,
  start_Date: new Date().toISOString(),
  Finish_Date: new Date(Date.now() + 86400000).toISOString(),
};

function renderEventCard(event: EventItem = sampleEvent, cartItems: never[] = []) {
  const store = configureStore({
    reducer: { cart: cartReducer },
    preloadedState: { cart: { items: cartItems } },
  });
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter>
          <EventCard event={event} />
        </MemoryRouter>
      </Provider>
    ),
  };
}

describe("EventCard", () => {
  it("renders event details and adds to cart", async () => {
    const user = userEvent.setup();
    const { store } = renderEventCard();

    expect(screen.getByText("Flash Sale Headphones")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(store.getState().cart.items).toHaveLength(1);
    expect(toast.success).toHaveBeenCalledWith("Added to cart");
  });

  it("shows error if already in cart or out of stock", async () => {
    const user = userEvent.setup();
    renderEventCard(sampleEvent, [{ ...sampleEvent, reviews: [], qty: 1 }] as never);
    await user.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(toast.error).toHaveBeenCalledWith("Item is already in your cart");

    renderEventCard({ ...sampleEvent, _id: "e2", stock: 0 });
    const buttons = screen.getAllByRole("button", { name: /add to cart/i });
    await user.click(buttons[1]);
    expect(toast.error).toHaveBeenCalledWith("Event item is out of stock");
  });
});
