import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/slices/cartSlice";
import { EventsPage } from "./EventsPage";

const mockUseGetAllEventsQuery = vi.fn();

vi.mock("@/store/api/catalogApi", () => ({
  useGetAllEventsQuery: () => mockUseGetAllEventsQuery(),
}));

function renderPage() {
  const store = configureStore({ reducer: { cart: cartReducer } });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <EventsPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("EventsPage", () => {
  it("renders loader, empty state, and active events", () => {
    mockUseGetAllEventsQuery.mockReturnValue({ data: [], isLoading: true });
    renderPage();
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();

    mockUseGetAllEventsQuery.mockReturnValue({ data: [], isLoading: false });
    renderPage();
    expect(screen.getByText("No active events right now.")).toBeInTheDocument();

    mockUseGetAllEventsQuery.mockReturnValue({
      isLoading: false,
      data: [
        {
          _id: "e1",
          name: "Holiday Sale",
          description: "Desc",
          category: "Cat",
          discountPrice: 50,
          stock: 5,
          images: [{ url: "https://example.com/e.png" }],
          shopId: "s1",
          shop: { _id: "s1", name: "Shop" },
          sold_out: 0,
          start_Date: new Date().toISOString(),
          Finish_Date: new Date(Date.now() + 86400000).toISOString(),
        },
      ],
    });
    renderPage();
    expect(screen.getByText("Holiday Sale")).toBeInTheDocument();
  });
});
