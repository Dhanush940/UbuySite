import { baseApi } from "../baseApi";
import type {
  CouponCode,
  EventItem,
  Order,
  Product,
  Shop,
  WithdrawMethod,
} from "@/types";

export interface CreateProductRequest {
  name: string;
  description: string;
  category: string;
  tags?: string;
  originalPrice?: number;
  discountPrice: number;
  stock: number;
  shopId: string;
  images: string[];
}

export interface CreateEventRequest extends CreateProductRequest {
  start_Date: string;
  Finish_Date: string;
}

export interface CreateCouponRequest {
  name: string;
  value: number;
  minAmount?: number;
  maxAmount?: number;
  selectedProduct?: string;
  shopId: string;
}

export interface UpdateSellerInfoRequest {
  name: string;
  description?: string;
  address: string;
  phoneNumber: string;
  zipCode: string;
}

export const sellerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Products
    createProduct: builder.mutation<
      { success: boolean; product: Product },
      CreateProductRequest
    >({
      query: (body) => ({
        url: "/product/create-product",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Products"],
    }),
    deleteShopProduct: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/product/delete-shop-product/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products"],
    }),

    // Events
    createEvent: builder.mutation<
      { success: boolean; event: EventItem },
      CreateEventRequest
    >({
      query: (body) => ({
        url: "/event/create-event",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Events"],
    }),
    deleteShopEvent: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/event/delete-shop-event/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Events"],
    }),

    // Coupons
    getShopCoupons: builder.query<CouponCode[], string>({
      query: (shopId) => `/coupon/get-coupon/${shopId}`,
      transformResponse: (res: {
        success: boolean;
        couponCodes: CouponCode[];
      }) => res.couponCodes ?? [],
      providesTags: ["Coupons"],
    }),
    createCouponCode: builder.mutation<
      { success: boolean; coupounCode: CouponCode },
      CreateCouponRequest
    >({
      query: (body) => ({
        url: "/coupon/create-coupon-code",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Coupons"],
    }),
    deleteCouponCode: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/coupon/delete-coupon/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Coupons"],
    }),

    // Orders & Refunds
    getSellerOrders: builder.query<Order[], string>({
      query: (shopId) => `/order/get-seller-all-orders/${shopId}`,
      transformResponse: (res: { success: boolean; orders: Order[] }) =>
        res.orders ?? [],
      providesTags: ["Orders"],
    }),
    updateOrderStatus: builder.mutation<
      { success: boolean; order: Order },
      { id: string; status: string }
    >({
      query: ({ id, status }) => ({
        url: `/order/update-order-status/${id}`,
        method: "PUT",
        body: { status },
      }),
      invalidatesTags: ["Orders", "Seller"],
    }),
    approveOrderRefund: builder.mutation<
      { success: boolean; message: string },
      { id: string; status: string }
    >({
      query: ({ id, status }) => ({
        url: `/order/order-refund-success/${id}`,
        method: "PUT",
        body: { status },
      }),
      invalidatesTags: ["Orders", "Seller"],
    }),

    // Settings & Payouts
    updateSellerInfo: builder.mutation<
      { success: boolean; shop: Shop },
      UpdateSellerInfoRequest
    >({
      query: (body) => ({
        url: "/shop/update-seller-info",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Seller"],
    }),
    updateShopAvatar: builder.mutation<
      { success: boolean; seller: Shop },
      { avatar: string }
    >({
      query: (body) => ({
        url: "/shop/update-shop-avatar",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Seller"],
    }),
    updatePaymentMethods: builder.mutation<
      { success: boolean; seller: Shop },
      { withdrawMethod: WithdrawMethod }
    >({
      query: (body) => ({
        url: "/shop/update-payment-methods",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Seller"],
    }),
    deleteWithdrawMethod: builder.mutation<
      { success: boolean; seller: Shop },
      void
    >({
      query: () => ({
        url: "/shop/delete-withdraw-method/",
        method: "DELETE",
      }),
      invalidatesTags: ["Seller"],
    }),
    createWithdrawRequest: builder.mutation<
      { success: boolean; withdraw: unknown },
      { amount: number }
    >({
      query: (body) => ({
        url: "/withdraw/create-withdraw-request",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Seller"],
    }),
  }),
});

export const {
  useCreateProductMutation,
  useDeleteShopProductMutation,
  useCreateEventMutation,
  useDeleteShopEventMutation,
  useGetShopCouponsQuery,
  useCreateCouponCodeMutation,
  useDeleteCouponCodeMutation,
  useGetSellerOrdersQuery,
  useUpdateOrderStatusMutation,
  useApproveOrderRefundMutation,
  useUpdateSellerInfoMutation,
  useUpdateShopAvatarMutation,
  useUpdatePaymentMethodsMutation,
  useDeleteWithdrawMethodMutation,
  useCreateWithdrawRequestMutation,
} = sellerApi;
