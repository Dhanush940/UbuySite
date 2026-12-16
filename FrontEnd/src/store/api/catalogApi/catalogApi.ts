import { baseApi } from "../baseApi";
import type { EventItem, Product, Shop } from "@/types";

interface ProductsResponse {
  success: boolean;
  products: Product[];
}

interface EventsResponse {
  success: boolean;
  events: EventItem[];
}

interface ShopInfoResponse {
  success: boolean;
  shop: Shop;
}

export const catalogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllProducts: builder.query<Product[], void>({
      query: () => "/product/get-all-products",
      transformResponse: (res: ProductsResponse) => res.products ?? [],
      providesTags: ["Products"],
    }),
    getShopProducts: builder.query<Product[], string>({
      query: (shopId) => `/product/get-all-products-shop/${shopId}`,
      transformResponse: (res: ProductsResponse) => res.products ?? [],
      providesTags: ["Products"],
    }),
    getAllEvents: builder.query<EventItem[], void>({
      query: () => "/event/get-all-events",
      transformResponse: (res: EventsResponse) => res.events ?? [],
      providesTags: ["Events"],
    }),
    getShopEvents: builder.query<EventItem[], string>({
      query: (shopId) => `/event/get-all-events/${shopId}`,
      transformResponse: (res: EventsResponse) => res.events ?? [],
      providesTags: ["Events"],
    }),
    getShopInfo: builder.query<Shop, string>({
      query: (shopId) => `/shop/get-shop-info/${shopId}`,
      transformResponse: (res: ShopInfoResponse) => res.shop,
      providesTags: ["Seller"],
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetShopProductsQuery,
  useGetAllEventsQuery,
  useGetShopEventsQuery,
  useGetShopInfoQuery,
} = catalogApi;
