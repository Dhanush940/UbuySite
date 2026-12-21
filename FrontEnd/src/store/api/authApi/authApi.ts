import { baseApi } from "../baseApi";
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
    getUser: builder.query<User | null, void>({
      query: () => "/user/getuser",
      transformResponse: (res: UserResponse) => res.user ?? null,
      providesTags: ["User"],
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
          if (data?.user) {
            dispatch(
              authApi.util.upsertQueryData("getUser", undefined, data.user),
            );
          }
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
            dispatch(
              authApi.util.upsertQueryData("getUser", undefined, data.user),
            );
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
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(authApi.util.upsertQueryData("getUser", undefined, null));
        } catch {
          // Handled by caller
        }
      },
    }),
    getSeller: builder.query<Shop | null, void>({
      query: () => "/shop/getSeller",
      transformResponse: (res: SellerResponse) => res.seller ?? null,
      providesTags: ["Seller"],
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
          if (data?.seller) {
            dispatch(
              authApi.util.upsertQueryData("getSeller", undefined, data.seller),
            );
          }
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
            dispatch(
              authApi.util.upsertQueryData("getSeller", undefined, data.seller),
            );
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
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(authApi.util.upsertQueryData("getSeller", undefined, null));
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
