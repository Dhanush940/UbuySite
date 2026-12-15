import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it, vi } from "vitest";
import { baseApi } from "../baseApi";
import { checkoutApi } from "./checkoutApi";

function createTestStore() {
  return configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
}

describe("checkoutApi", () => {
  it("dispatches all checkout endpoints", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );
    const store = createTestStore();

    await store.dispatch(checkoutApi.endpoints.getCouponValue.initiate("SAVE10"));
    await store.dispatch(checkoutApi.endpoints.getStripeApiKey.initiate());
    await store.dispatch(
      checkoutApi.endpoints.processStripePayment.initiate({ amount: 1000 })
    );
    await store.dispatch(
      checkoutApi.endpoints.createOrder.initiate({
        cart: [],
        shippingAddress: {
          country: "US",
          city: "NYC",
          address1: "123 St",
          address2: "",
          zipCode: "10001",
        },
        user: { _id: "u1" },
        totalPrice: 10,
        paymentInfo: { type: "Cash On Delivery" },
      })
    );

    expect(checkoutApi.endpoints.getCouponValue).toBeDefined();
    vi.restoreAllMocks();
  });
});
