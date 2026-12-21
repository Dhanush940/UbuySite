import { useState } from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@/store/api/baseApi";
import { SellerProtectedRoute } from "./SellerProtectedRoute";

const mockUseGetSellerQuery = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetSellerQuery: () => mockUseGetSellerQuery(),
  };
});

function renderRoute() {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/shop-login" element={<div>Shop Login Page</div>} />
          <Route
            path="/dashboard"
            element={
              <SellerProtectedRoute>
                <div>Seller Dashboard</div>
              </SellerProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

function DummyProductForm() {
  const [name, setName] = useState("");
  return (
    <input
      aria-label="Product Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  );
}

describe("SellerProtectedRoute", () => {
  beforeEach(() => {
    mockUseGetSellerQuery.mockReset();
  });

  it("renders loader while isLoading is true", () => {
    mockUseGetSellerQuery.mockReturnValue({
      data: null,
      isLoading: true,
      isFetching: true,
      isError: false,
    });
    renderRoute();
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
  });

  it("redirects to /shop-login when not a seller", () => {
    mockUseGetSellerQuery.mockReturnValue({
      data: null,
      isLoading: false,
      isFetching: false,
      isError: false,
    });
    renderRoute();
    expect(screen.getByText("Shop Login Page")).toBeInTheDocument();
  });

  it("renders children when seller is authenticated", () => {
    mockUseGetSellerQuery.mockReturnValue({
      data: { _id: "s1", name: "Shop" },
      isLoading: false,
      isFetching: false,
      isError: false,
    });
    renderRoute();
    expect(screen.getByText("Seller Dashboard")).toBeInTheDocument();
  });

  it("preserves child form state during background refetch (isFetching true, isLoading false)", async () => {
    const user = userEvent.setup();
    mockUseGetSellerQuery.mockReturnValue({
      data: { _id: "s1", name: "Shop" },
      isLoading: false,
      isFetching: false,
      isError: false,
    });

    const store = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer },
      middleware: (getDefault) => getDefault().concat(baseApi.middleware),
    });

    const { rerender } = render(
      <Provider store={store}>
        <MemoryRouter initialEntries={["/dashboard"]}>
          <Routes>
            <Route
              path="/dashboard"
              element={
                <SellerProtectedRoute>
                  <DummyProductForm />
                </SellerProtectedRoute>
              }
            />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    const input = screen.getByLabelText("Product Name");
    await user.type(input, "Wireless Mouse");
    expect(input).toHaveValue("Wireless Mouse");

    // Simulate background refetch on window focus
    mockUseGetSellerQuery.mockReturnValue({
      data: { _id: "s1", name: "Shop" },
      isLoading: false,
      isFetching: true,
      isError: false,
    });

    await act(async () => {
      rerender(
        <Provider store={store}>
          <MemoryRouter initialEntries={["/dashboard"]}>
            <Routes>
              <Route
                path="/dashboard"
                element={
                  <SellerProtectedRoute>
                    <DummyProductForm />
                  </SellerProtectedRoute>
                }
              />
            </Routes>
          </MemoryRouter>
        </Provider>
      );
    });

    expect(screen.queryByRole("status", { name: "Loading" })).not.toBeInTheDocument();
    expect(screen.getByLabelText("Product Name")).toHaveValue("Wireless Mouse");
  });
});
