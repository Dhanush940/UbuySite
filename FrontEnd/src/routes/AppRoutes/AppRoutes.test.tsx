import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it, vi } from "vitest";
import { baseApi } from "@/store/api/baseApi";
import { AppRoutes } from "./AppRoutes";
import { ROUTES } from "../paths";

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetUserQuery: () => ({
      data: null,
      isLoading: false,
      isFetching: false,
      isError: false,
    }),
    useGetSellerQuery: () => ({
      data: null,
      isLoading: false,
      isFetching: false,
      isError: false,
    }),
  };
});

function renderRoute(initialEntry: string) {
  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <AppRoutes />
      </MemoryRouter>
    </Provider>
  );
}

describe("AppRoutes", () => {
  it("renders login route", () => {
    renderRoute(ROUTES.LOGIN);
    expect(
      screen.getByText(/sign in to your account/i)
    ).toBeInTheDocument();
  });

  it("redirects unauthenticated user from protected /profile to /login", () => {
    renderRoute(ROUTES.PROFILE);
    expect(
      screen.getByText(/sign in to your account/i)
    ).toBeInTheDocument();
  });

  it("renders 404 NotFoundPage for unknown routes", () => {
    renderRoute("/non-existent-route");
    expect(screen.getByText(/page not found/i)).toBeInTheDocument();
  });
});
