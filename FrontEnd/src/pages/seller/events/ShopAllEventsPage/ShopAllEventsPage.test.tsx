import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { ShopAllEventsPage } from "./ShopAllEventsPage";

const mockUseGetShopEventsQuery = vi.fn();
const mockDeleteEvent = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetSellerQuery: () => ({
      data: { _id: "s1" },
      isLoading: false,
      isFetching: false,
      isError: false,
    }),
  };
});

vi.mock("@/store/api/catalogApi", () => ({
  useGetShopEventsQuery: (...args: unknown[]) => mockUseGetShopEventsQuery(...args),
}));

vi.mock("@/store/api/sellerApi", () => ({
  useDeleteShopEventMutation: () => [mockDeleteEvent],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderPage() {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>
        <ShopAllEventsPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("ShopAllEventsPage", () => {
  it("renders events and deletes an event", async () => {
    const user = userEvent.setup();
    mockDeleteEvent.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });
    mockUseGetShopEventsQuery.mockReturnValue({
      isLoading: false,
      data: [{ _id: "e1", name: "Spring Sale", discountPrice: 25, stock: 5, sold_out: 1 }],
    });

    renderPage();
    expect(screen.getByText("Spring Sale")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(mockDeleteEvent).toHaveBeenCalledWith("e1");
    expect(toast.success).toHaveBeenCalledWith("Deleted Spring Sale");
  });
});
