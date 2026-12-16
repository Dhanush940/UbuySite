import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Shop, User } from "@/types";

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  userLoading: boolean;
  seller: Shop | null;
  isSeller: boolean;
  sellerLoading: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  userLoading: false,
  seller: null,
  isSeller: false,
  sellerLoading: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
      state.isAuthenticated = Boolean(action.payload);
      state.userLoading = false;
    },
    setUserLoading(state, action: PayloadAction<boolean>) {
      state.userLoading = action.payload;
    },
    clearUser(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.userLoading = false;
    },
    setSeller(state, action: PayloadAction<Shop | null>) {
      state.seller = action.payload;
      state.isSeller = Boolean(action.payload);
      state.sellerLoading = false;
    },
    setSellerLoading(state, action: PayloadAction<boolean>) {
      state.sellerLoading = action.payload;
    },
    clearSeller(state) {
      state.seller = null;
      state.isSeller = false;
      state.sellerLoading = false;
    },
  },
});

export const {
  setUser,
  setUserLoading,
  clearUser,
  setSeller,
  setSellerLoading,
  clearSeller,
} = authSlice.actions;

export default authSlice.reducer;
