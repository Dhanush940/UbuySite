import { baseApi } from "../baseApi";
import type { User } from "@/types";

export interface UpdateUserInfoRequest {
  name: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export interface UpdateUserAddressRequest {
  country: string;
  city: string;
  address1: string;
  address2?: string;
  zipCode: string;
  addressType: string;
}

export interface UpdateUserPasswordRequest {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UserMutationResponse {
  success: boolean;
  user: User;
}

export interface MessageResponse {
  success: boolean;
  message: string;
}

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    updateUserInfo: builder.mutation<UserMutationResponse, UpdateUserInfoRequest>({
      query: (body) => ({
        url: "/user/update-user-info",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["User"],
    }),
    updateUserAvatar: builder.mutation<UserMutationResponse, { avatar: string }>({
      query: (body) => ({
        url: "/user/update-avatar",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["User"],
    }),
    updateUserAddresses: builder.mutation<
      UserMutationResponse,
      UpdateUserAddressRequest
    >({
      query: (body) => ({
        url: "/user/update-user-addresses",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["User"],
    }),
    deleteUserAddress: builder.mutation<UserMutationResponse, string>({
      query: (addressId) => ({
        url: `/user/delete-user-address/${addressId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
    updateUserPassword: builder.mutation<
      MessageResponse,
      UpdateUserPasswordRequest
    >({
      query: (body) => ({
        url: "/user/update-user-password",
        method: "PUT",
        body,
      }),
    }),
  }),
});

export const {
  useUpdateUserInfoMutation,
  useUpdateUserAvatarMutation,
  useUpdateUserAddressesMutation,
  useDeleteUserAddressMutation,
  useUpdateUserPasswordMutation,
} = userApi;
