import { baseApi } from "../baseApi";
import {
  clearSeller,
  clearUser,
  setSeller,
  setSellerLoading,
  setUser,
  setUserLoading,
} from "@/store/slices/authSlice";
import type { Shop, User } from "@/types";

interface UserResponse {
  success: boolean;
  user: User;
}

interface SellerResponse {
  success: boolean;
  seller: Shop;
}

interface MessageResponse {
  success: boolean;
  message: string;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  avatar: string;
}

export interface CreateShopPayload {
  name: string;
  email: string;
  password: string;
  avatar: string;
  address: string;
  phoneNumber: string;
  zipCode: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query<UserResponse, void>({
      query: () => "/user/getuser",
      providesTags: ["User"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        dispatch(setUserLoading(true));
        try {
          const { data } = await queryFulfilled;
          dispatch(setUser(data.user));
        } catch {
          dispatch(clearUser());
        }
      },
    }),
    loginUser: builder.mutation<
      UserResponse,
      { email: string; password: string }
    >({
      query: (body) => ({
        url: "/user/login-user",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setUser(data.user));
        } catch {
          // Handled by caller
        }
      },
    }),
    registerUser: builder.mutation<MessageResponse, CreateUserPayload>({
      query: (body) => ({
        url: "/user/create-user",
        method: "POST",
        body,
      }),
    }),
    activateUser: builder.mutation<UserResponse, { activation_token: string }>({
      query: (body) => ({
        url: "/user/activation",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.user) {
            dispatch(setUser(data.user));
          }
        } catch {
          // Handled by caller
        }
      },
    }),
    logoutUser: builder.mutation<MessageResponse, void>({
      query: () => ({
        url: "/user/logout",
        method: "GET",
      }),
      invalidatesTags: ["User"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(clearUser());
        } catch {
          // Handled by caller
        }
      },
    }),
    getSeller: builder.query<SellerResponse, void>({
      query: () => "/shop/getSeller",
      providesTags: ["Seller"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        dispatch(setSellerLoading(true));
        try {
          const { data } = await queryFulfilled;
          dispatch(setSeller(data.seller));
        } catch {
          dispatch(clearSeller());
        }
      },
    }),
    loginShop: builder.mutation<
      SellerResponse,
      { email: string; password: string }
    >({
      query: (body) => ({
        url: "/shop/login-shop",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Seller"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setSeller(data.seller));
        } catch {
          // Handled by caller
        }
      },
    }),
    registerShop: builder.mutation<MessageResponse, CreateShopPayload>({
      query: (body) => ({
        url: "/shop/create-shop",
        method: "POST",
        body,
      }),
    }),
    activateShop: builder.mutation<
      SellerResponse,
      { activation_token: string }
    >({
      query: (body) => ({
        url: "/shop/activation",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Seller"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.seller) {
            dispatch(setSeller(data.seller));
          }
        } catch {
          // Handled by caller
        }
      },
    }),
    logoutShop: builder.mutation<MessageResponse, void>({
      query: () => ({
        url: "/shop/logout",
        method: "GET",
      }),
      invalidatesTags: ["Seller"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(clearSeller());
        } catch {
          // Handled by caller
        }
      },
    }),
  }),
});

export const {
  useGetUserQuery,
  useLoginUserMutation,
  useRegisterUserMutation,
  useActivateUserMutation,
  useLogoutUserMutation,
  useGetSellerQuery,
  useLoginShopMutation,
  useRegisterShopMutation,
  useActivateShopMutation,
  useLogoutShopMutation,
} = authApi;
