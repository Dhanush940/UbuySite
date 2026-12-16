import { describe, expect, it } from "vitest";
import authReducer, {
  clearSeller,
  clearUser,
  setSeller,
  setSellerLoading,
  setUser,
  setUserLoading,
} from "./authSlice";
import type { Shop, User } from "@/types";

const mockUser = { _id: "u1", name: "Alice", email: "alice@example.com" } as User;
const mockSeller = { _id: "s1", name: "Shop One", email: "shop@example.com" } as Shop;

describe("authSlice", () => {
  it("handles user loading, setUser, and clearUser", () => {
    let state = authReducer(undefined, setUserLoading(true));
    expect(state.userLoading).toBe(true);

    state = authReducer(state, setUser(mockUser));
    expect(state.user).toEqual(mockUser);
    expect(state.isAuthenticated).toBe(true);
    expect(state.userLoading).toBe(false);

    state = authReducer(state, clearUser());
    expect(state.user).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.userLoading).toBe(false);
  });

  it("handles seller loading, setSeller, and clearSeller", () => {
    let state = authReducer(undefined, setSellerLoading(true));
    expect(state.sellerLoading).toBe(true);

    state = authReducer(state, setSeller(mockSeller));
    expect(state.seller).toEqual(mockSeller);
    expect(state.isSeller).toBe(true);
    expect(state.sellerLoading).toBe(false);

    state = authReducer(state, clearSeller());
    expect(state.seller).toBeNull();
    expect(state.isSeller).toBe(false);
    expect(state.sellerLoading).toBe(false);
  });
});
