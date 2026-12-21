import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it, vi } from "vitest";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { ShopCreatePage } from "./ShopCreatePage";

const mockRegisterShop = vi.fn();
const mockUseGetSellerQuery = vi.fn();

vi.mock("@/store/api/authApi", () => ({
  useRegisterShopMutation: () => [mockRegisterShop, { isLoading: false }],
  useGetSellerQuery: () => mockUseGetSellerQuery(),
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderShopCreatePage() {
  mockUseGetSellerQuery.mockReturnValue({
    data: null,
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
        <ShopCreatePage />
      </MemoryRouter>
    </Provider>
  );
}

describe("ShopCreatePage", () => {
  it("validates required shop fields on submit", async () => {
    const user = userEvent.setup();
    renderShopCreatePage();

    await user.click(screen.getByRole("button", { name: /create shop/i }));

    expect(
      await screen.findByText(/shop name must be at least 2 characters/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/please enter a valid phone number/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeInTheDocument();
  });

  it("requires avatar and submits valid shop registration", async () => {
    const user = userEvent.setup();
    mockRegisterShop.mockReturnValue({
      unwrap: () => Promise.resolve({ message: "Shop activation sent" }),
    });

    const { container } = renderShopCreatePage();
    await user.type(screen.getByLabelText(/Shop Name/i), "Tech Store");
    await user.type(screen.getByLabelText(/Phone Number/i), "1234567890");
    await user.type(screen.getByLabelText(/Email Address/i), "shop@example.com");
    await user.type(screen.getByLabelText(/^Address$/i), "123 Market St");
    await user.type(screen.getByLabelText(/Zip Code/i), "10001");
    await user.type(screen.getByLabelText(/^Password$/i), "secret123");

    await user.click(screen.getByRole("button", { name: /create shop/i }));
    expect(toast.error).toHaveBeenCalledWith("Please upload a shop logo/avatar.");

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["logo"], "logo.png", { type: "image/png" });
    await user.upload(fileInput, file);
    await user.click(screen.getByRole("button", { name: /create shop/i }));

    await vi.waitFor(() => expect(mockRegisterShop).toHaveBeenCalled());
    expect(toast.success).toHaveBeenCalledWith("Shop activation sent");
  });

  it("redirects to /dashboard when already a seller", () => {
    mockUseGetSellerQuery.mockReturnValue({
      data: { _id: "s1" },
      isLoading: false,
      isFetching: false,
      isError: false,
    });
    const store = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer },
      middleware: (getDefault) => getDefault().concat(baseApi.middleware),
    });
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={["/shop-create"]}>
          <Routes>
            <Route path="/shop-create" element={<ShopCreatePage />} />
            <Route path="/dashboard" element={<div>Seller Dashboard</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText("Seller Dashboard")).toBeInTheDocument();
  });
});
