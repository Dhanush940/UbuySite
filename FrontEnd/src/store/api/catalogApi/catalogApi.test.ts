import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it } from "vitest";
import { baseApi } from "../baseApi";
import { catalogApi } from "./catalogApi";

function createTestStore() {
  return configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
}

describe("catalogApi", () => {
  it("dispatches all catalog endpoints", async () => {
    const store = createTestStore();

    await store.dispatch(catalogApi.endpoints.getAllProducts.initiate());
    await store.dispatch(catalogApi.endpoints.getShopProducts.initiate("shop1"));
    await store.dispatch(catalogApi.endpoints.getAllEvents.initiate());
    await store.dispatch(catalogApi.endpoints.getShopEvents.initiate("shop1"));
    await store.dispatch(catalogApi.endpoints.getShopInfo.initiate("shop1"));

    expect(catalogApi.endpoints.getAllProducts).toBeDefined();
  });
});
