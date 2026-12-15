import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it } from "vitest";
import authReducer from "@/store/slices/authSlice";
import { baseApi } from "@/store/api/baseApi";
import { ShopCreatePage } from "./ShopCreatePage";

function renderShopCreatePage() {
  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      auth: authReducer,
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
});
