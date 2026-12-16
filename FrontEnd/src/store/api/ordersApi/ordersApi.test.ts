import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it } from "vitest";
import { baseApi } from "../baseApi";
import { ordersApi } from "./ordersApi";

function createTestStore() {
  return configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
}

describe("ordersApi", () => {
  it("dispatches all orders endpoints", async () => {
    const store = createTestStore();

    await store.dispatch(ordersApi.endpoints.getUserOrders.initiate("u1"));
    await store.dispatch(
      ordersApi.endpoints.requestOrderRefund.initiate({
        orderId: "o1",
        status: "Processing refund",
      })
    );

    expect(ordersApi.endpoints.getUserOrders).toBeDefined();
  });
});
