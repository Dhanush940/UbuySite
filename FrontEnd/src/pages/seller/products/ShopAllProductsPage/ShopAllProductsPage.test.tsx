import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { ShopAllProductsPage } from "./ShopAllProductsPage";

const mockUseGetShopProductsQuery = vi.fn();
const mockDeleteProduct = vi.fn();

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
  useGetShopProductsQuery: (...args: unknown[]) => mockUseGetShopProductsQuery(...args),
}));

vi.mock("@/store/api/sellerApi", () => ({
  useDeleteShopProductMutation: () => [mockDeleteProduct],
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
        <ShopAllProductsPage />
      </MemoryRouter>
    </Provider>
  );
}

describe("ShopAllProductsPage", () => {
  it("renders products and deletes a product", async () => {
    const user = userEvent.setup();
    mockDeleteProduct.mockReturnValue({
      unwrap: () => Promise.resolve({ success: true }),
    });
    mockUseGetShopProductsQuery.mockReturnValue({
      isLoading: false,
      data: [{ _id: "p1", name: "Desk Lamp", discountPrice: 30, stock: 10, sold_out: 2 }],
    });

    renderPage();
    expect(screen.getByText("Desk Lamp")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(mockDeleteProduct).toHaveBeenCalledWith("p1");
    expect(toast.success).toHaveBeenCalledWith("Deleted Desk Lamp");
  });
});
