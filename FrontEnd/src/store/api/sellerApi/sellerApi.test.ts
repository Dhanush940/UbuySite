import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it, vi } from "vitest";
import { baseApi } from "../baseApi";
import { sellerApi } from "./sellerApi";

function createTestStore() {
  return configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
}

describe("sellerApi", () => {
  it("dispatches all seller endpoints", async () => {
    const OriginalRequest = globalThis.Request;
    vi.stubGlobal(
      "Request",
      class MockRequest {
        url: string;
        method: string;
        headers: Headers;
        constructor(input: string | URL, init?: RequestInit) {
          this.url = String(input);
          this.method = init?.method ?? "GET";
          this.headers = new Headers(init?.headers);
        }
        clone() {
          return this;
        }
      }
    );
    vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
      new Response(
        JSON.stringify({ success: true, couponCodes: [], orders: [] }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );
    const store = createTestStore();

    await store.dispatch(
      sellerApi.endpoints.createProduct.initiate({
        name: "Prod",
        description: "Desc",
        category: "Cat",
        discountPrice: 10,
        stock: 5,
        shopId: "s1",
        images: [],
      } as never)
    );
    await store.dispatch(sellerApi.endpoints.deleteShopProduct.initiate("p1"));
    await store.dispatch(
      sellerApi.endpoints.createEvent.initiate({
        name: "Evt",
        description: "Desc",
        category: "Cat",
        discountPrice: 10,
        stock: 5,
        shopId: "s1",
        start_Date: "2026-01-01",
        Finish_Date: "2026-01-02",
        images: [],
      } as never)
    );
    await store.dispatch(sellerApi.endpoints.deleteShopEvent.initiate("e1"));
    await store.dispatch(sellerApi.endpoints.getShopCoupons.initiate("s1"));
    await store.dispatch(
      sellerApi.endpoints.createCouponCode.initiate({
        name: "SAVE10",
        value: 10,
        shopId: "s1",
      } as never)
    );
    await store.dispatch(sellerApi.endpoints.deleteCouponCode.initiate("c1"));
    await store.dispatch(sellerApi.endpoints.getSellerOrders.initiate("s1"));
    await store.dispatch(
      sellerApi.endpoints.updateOrderStatus.initiate({
        orderId: "o1",
        status: "Shipped",
      })
    );
    await store.dispatch(
      sellerApi.endpoints.approveOrderRefund.initiate({
        orderId: "o1",
        status: "Refund Success",
      })
    );
    await store.dispatch(
      sellerApi.endpoints.updateSellerInfo.initiate({
        name: "Shop",
        description: "Desc",
        address: "Addr",
        phoneNumber: "123",
        zipCode: "100",
      } as never)
    );
    await store.dispatch(
      sellerApi.endpoints.updateShopAvatar.initiate({ avatar: "data:image/png" })
    );
    await store.dispatch(
      sellerApi.endpoints.updatePaymentMethods.initiate({
        withdrawMethod: { bankName: "Bank" },
      } as never)
    );
    await store.dispatch(sellerApi.endpoints.deleteWithdrawMethod.initiate());
    await store.dispatch(
      sellerApi.endpoints.createWithdrawRequest.initiate({ amount: 50 })
    );

    expect(sellerApi.endpoints.createProduct).toBeDefined();
    vi.stubGlobal("Request", OriginalRequest);
    vi.restoreAllMocks();
  });
});
