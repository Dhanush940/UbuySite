import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { afterEach, describe, expect, it, vi } from "vitest";
import { baseApi } from "./baseApi";
import { catalogApi } from "../catalogApi";
import { checkoutApi } from "../checkoutApi";

function createTestStore() {
  const store = configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
  const cleanup = setupListeners(store.dispatch);
  return { store, cleanup };
}

function stubFetch(payload: unknown) {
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
  return vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
    new Response(JSON.stringify(payload), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })
  );
}

describe("baseApi refetchOnFocus", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("refetches active queries when the window regains focus", async () => {
    const fetchSpy = stubFetch({ success: true, products: [] });
    const { store, cleanup } = createTestStore();

    const sub = store.dispatch(catalogApi.endpoints.getAllProducts.initiate());
    await sub;
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new Event("focus"));
    await vi.waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledTimes(2);
    });

    sub.unsubscribe();
    cleanup();
  });

  it("does not refetch subscriptions that opt out of refetchOnFocus", async () => {
    const fetchSpy = stubFetch({ stripeApikey: "pk_test_123" });
    const { store, cleanup } = createTestStore();

    const sub = store.dispatch(
      checkoutApi.endpoints.getStripeApiKey.initiate(undefined, {
        subscriptionOptions: { refetchOnFocus: false },
      })
    );
    await sub;
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new Event("focus"));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    sub.unsubscribe();
    cleanup();
  });
});
