import { baseApi } from "../baseApi";
import type { Order } from "@/types";

export interface GetUserOrdersResponse {
  success: boolean;
  orders: Order[];
}

export interface OrderRefundResponse {
  success: boolean;
  order: Order;
  message: string;
}

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserOrders: builder.query<Order[], string>({
      query: (userId) => `/order/get-all-orders/${userId}`,
      transformResponse: (res: GetUserOrdersResponse) => res.orders ?? [],
      providesTags: ["Orders"],
    }),
    requestOrderRefund: builder.mutation<
      OrderRefundResponse,
      { orderId: string; status?: string }
    >({
      query: ({ orderId, status = "Processing refund" }) => ({
        url: `/order/order-refund/${orderId}`,
        method: "PUT",
        body: { status },
      }),
      invalidatesTags: ["Orders"],
    }),
  }),
});

export const { useGetUserOrdersQuery, useRequestOrderRefundMutation } =
  ordersApi;
