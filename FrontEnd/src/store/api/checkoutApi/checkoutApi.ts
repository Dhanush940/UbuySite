import { baseApi } from "../baseApi";
import type { CartItem, CouponCode, Order, ShippingAddress, User } from "@/types";

export interface CouponLookupResponse {
  success: boolean;
  couponCode: CouponCode | null;
}

export interface StripeApiKeyResponse {
  stripeApikey: string;
}

export interface ProcessPaymentRequest {
  amount: number;
}

export interface ProcessPaymentResponse {
  success: boolean;
  client_secret: string;
}

export interface CreateOrderRequest {
  cart: CartItem[];
  shippingAddress: ShippingAddress;
  user: Partial<User>;
  totalPrice: number;
  paymentInfo: {
    id?: string;
    status?: string;
    type: string;
  };
}

export interface CreateOrderResponse {
  success: boolean;
  orders: Order[];
}

export const checkoutApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCouponValue: builder.query<CouponLookupResponse, string>({
      query: (name) => `/coupon/get-coupon-value/${encodeURIComponent(name)}`,
    }),
    getStripeApiKey: builder.query<StripeApiKeyResponse, void>({
      query: () => "/payment/stripeapikey",
      keepUnusedDataFor: 3600,
    }),
    processStripePayment: builder.mutation<
      ProcessPaymentResponse,
      ProcessPaymentRequest
    >({
      query: (body) => ({
        url: "/payment/process",
        method: "POST",
        body,
      }),
    }),
    createOrder: builder.mutation<CreateOrderResponse, CreateOrderRequest>({
      query: (body) => ({
        url: "/order/create-order",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Orders"],
    }),
  }),
});

export const {
  useLazyGetCouponValueQuery,
  useGetStripeApiKeyQuery,
  useProcessStripePaymentMutation,
  useCreateOrderMutation,
} = checkoutApi;
