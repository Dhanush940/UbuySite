import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { ShopCreateEventPage } from "./ShopCreateEventPage";

const mockCreateEvent = vi.fn();

vi.mock("@/store/api/sellerApi", () => ({
  useCreateEventMutation: () => [mockCreateEvent, { isLoading: false }],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("ShopCreateEventPage", () => {
  it("validates required fields on submit", async () => {
    const user = userEvent.setup();
    const store = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer, auth: authReducer },
      preloadedState: {
        auth: {
          user: null,
          isAuthenticated: false,
          userLoading: false,
          seller: { _id: "s1" } as never,
          isSeller: true,
          sellerLoading: false,
        },
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter>
          <ShopCreateEventPage />
        </MemoryRouter>
      </Provider>
    );

    await user.click(screen.getByRole("button", { name: /Create Event/i }));
    expect(mockCreateEvent).not.toHaveBeenCalled();
  });
});
