import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { baseApi } from "@/store/api/baseApi";
import { AddressBookTab } from "./AddressBookTab";

const mockUpdateAddresses = vi.fn();
const mockDeleteAddress = vi.fn();
const mockUseGetUserQuery = vi.fn();

vi.mock("@/store/api/authApi", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/store/api/authApi")>();
  return {
    ...actual,
    useGetUserQuery: () => mockUseGetUserQuery(),
  };
});

vi.mock("@/store/api/userApi", () => ({
  useUpdateUserAddressesMutation: () => [mockUpdateAddresses, { isLoading: false }],
  useDeleteUserAddressMutation: () => [mockDeleteAddress],
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderAddressBook(addresses: unknown[] = []) {
  mockUseGetUserQuery.mockReturnValue({
    data: {
      _id: "u1",
      name: "Alice",
      email: "alice@example.com",
      addresses,
    },
    isLoading: false,
    isFetching: false,
    isError: false,
  });

  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
  return render(
    <Provider store={store}>
      <AddressBookTab />
    </Provider>
  );
}

describe("AddressBookTab", () => {
  it("renders empty state when user has no addresses", () => {
    renderAddressBook([]);
    expect(screen.getByText(/No saved addresses/i)).toBeInTheDocument();
  });

  it("renders saved addresses and deletes an address", async () => {
    const user = userEvent.setup();
    mockDeleteAddress.mockReturnValue({
      unwrap: () => Promise.resolve({ user: { _id: "u1", addresses: [] } }),
    });

    renderAddressBook([
      {
        _id: "a1",
        addressType: "Home",
        address1: "123 Main St",
        address2: "Apt 4",
        city: "New York",
        country: "US",
        zipCode: 10001,
      },
    ]);

    expect(screen.getByText(/123 Main St/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(mockDeleteAddress).toHaveBeenCalledWith("a1");
    expect(toast.success).toHaveBeenCalled();
  });

  it("opens Add New dialog and validates empty submit", async () => {
    const user = userEvent.setup();
    renderAddressBook([]);

    await user.click(screen.getByRole("button", { name: /Add New/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Save Address/i }));
    expect(mockUpdateAddresses).not.toHaveBeenCalled();
  });

  it("shows error toast when deleting address fails", async () => {
    const user = userEvent.setup();
    mockDeleteAddress.mockReturnValue({
      unwrap: () => Promise.reject({ data: { message: "Delete failed" } }),
    });

    renderAddressBook([
      {
        _id: "a1",
        addressType: "Home",
        address1: "123 Main St",
        address2: "",
        city: "New York",
        country: "US",
        zipCode: 10001,
      },
    ]);

    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(toast.error).toHaveBeenCalledWith("Delete failed");
  });
});
