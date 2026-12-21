import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { ShopSettingsPage } from "./ShopSettingsPage";

const mockUpdateSellerInfo = vi.fn();
const mockUpdateShopAvatar = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetSellerQuery: () => ({
      data: {
        _id: "s1",
        name: "Tech Shop",
        description: "Best shop",
        address: "123 Market St",
        phoneNumber: "1234567890",
        zipCode: "10001",
      },
      isLoading: false,
      isFetching: false,
      isError: false,
    }),
  };
});

vi.mock("@/store/api/sellerApi", () => ({
  useUpdateSellerInfoMutation: () => [mockUpdateSellerInfo, { isLoading: false }],
  useUpdateShopAvatarMutation: () => [mockUpdateShopAvatar, { isLoading: false }],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("ShopSettingsPage", () => {
  it("submits updated shop settings and uploads avatar", async () => {
    const user = userEvent.setup();
    mockUpdateSellerInfo.mockReturnValue({
      unwrap: () => Promise.resolve({ seller: { _id: "s1", name: "Tech Shop" } }),
    });
    mockUpdateShopAvatar.mockReturnValue({
      unwrap: () => Promise.resolve({ seller: { _id: "s1", name: "Tech Shop" } }),
    });

    const store = configureStore({
      reducer: { [baseApi.reducerPath]: baseApi.reducer },
      middleware: (getDefault) => getDefault().concat(baseApi.middleware),
    });

    const { container } = render(
      <Provider store={store}>
        <MemoryRouter>
          <ShopSettingsPage />
        </MemoryRouter>
      </Provider>
    );

    await user.click(screen.getByRole("button", { name: /Update Shop/i }));
    expect(mockUpdateSellerInfo).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalled();

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["logo"], "logo.png", { type: "image/png" });
    await user.upload(fileInput, file);
    await vi.waitFor(() => expect(mockUpdateShopAvatar).toHaveBeenCalled());
  });
});
