import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it } from "vitest";
import authReducer from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { AppRoutes } from "./AppRoutes";
import { ROUTES } from "../paths";

function renderRoute(initialEntry: string) {
  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      auth: authReducer,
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
