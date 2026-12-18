import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import type { EventItem } from "@/types";
import { EventsSection } from "./EventsSection";

const sampleEvent: EventItem = {
  _id: "e1",
  name: "Mega Event",
  description: "Desc",
  category: "Cat",
  discountPrice: 50,
  stock: 5,
  images: [{ url: "" }],
  shopId: "s1",
  shop: {
    _id: "s1",
    name: "Shop",
    email: "s@example.com",
    address: "Addr",
    phoneNumber: "123",
    zipCode: "100",
    role: "Seller",
    avatar: { url: "" },
    availableBalance: 0,
  },
  sold_out: 0,
  start_Date: new Date().toISOString(),
  Finish_Date: new Date(Date.now() + 86400000).toISOString(),
};

describe("EventsSection", () => {
  it("returns null when events is empty", () => {
    const { container } = render(<EventsSection events={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders popular events section", () => {
    const store = configureStore({ reducer: { cart: cartReducer } });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <EventsSection events={[sampleEvent]} />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText("Popular Events")).toBeInTheDocument();
    expect(screen.getByText("Mega Event")).toBeInTheDocument();
  });
});
