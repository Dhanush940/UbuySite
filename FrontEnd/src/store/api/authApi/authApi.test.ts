import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it, vi } from "vitest";
import { baseApi } from "../baseApi";
import { authApi } from "./authApi";

function createTestStore() {
  return configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
}

describe("authApi", () => {
  it("dispatches all user and seller auth endpoints", async () => {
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
      },
    );
    vi.spyOn(globalThis, "fetch").mockImplementation(
      async () =>
        new Response(
          JSON.stringify({
            success: true,
            user: { _id: "u1", name: "Alice" },
            seller: { _id: "s1", name: "Shop" },
            message: "ok",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
    );
    const store = createTestStore();

    await store.dispatch(authApi.endpoints.getUser.initiate());
    await store.dispatch(
      authApi.endpoints.loginUser.initiate({
        email: "a@b.com",
        password: "123456",
      }),
    );
    await store.dispatch(
      authApi.endpoints.registerUser.initiate({
        name: "Alice",
        email: "a@b.com",
        password: "123456",
        avatar: "",
      }),
    );
    await store.dispatch(
      authApi.endpoints.activateUser.initiate({ activation_token: "tok" }),
    );
    await store.dispatch(authApi.endpoints.logoutUser.initiate());

    await store.dispatch(authApi.endpoints.getSeller.initiate());
    await store.dispatch(
      authApi.endpoints.loginShop.initiate({
        email: "s@b.com",
        password: "123456",
      }),
    );
    await store.dispatch(
      authApi.endpoints.registerShop.initiate({
        name: "Shop",
        email: "s@b.com",
        password: "123456",
        avatar: "",
        address: "123 St",
        phoneNumber: "1234567",
        zipCode: "10001",
      }),
    );
    await store.dispatch(
      authApi.endpoints.activateShop.initiate({ activation_token: "tok" }),
    );
    await store.dispatch(authApi.endpoints.logoutShop.initiate());

    expect(authApi.endpoints.getUser).toBeDefined();
    await vi.waitFor(() => {
      expect(
        authApi.endpoints.getUser.select()(store.getState()).data,
      ).toBeNull();
      expect(
        authApi.endpoints.getSeller.select()(store.getState()).data,
      ).toBeNull();
    });
    vi.stubGlobal("Request", OriginalRequest);
    vi.restoreAllMocks();
  });

  it("populates and clears RTK Query cache on login and logout without authSlice", async () => {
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
      },
    );
    vi.spyOn(globalThis, "fetch").mockImplementation(
      async () =>
        new Response(
          JSON.stringify({
            success: true,
            user: { _id: "u1", name: "Alice" },
            seller: { _id: "s1", name: "Shop" },
            message: "ok",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
    );
    const store = createTestStore();

    await store.dispatch(
      authApi.endpoints.loginUser.initiate({
        email: "a@b.com",
        password: "123456",
      }),
    );
    await vi.waitFor(() => {
      expect(authApi.endpoints.getUser.select()(store.getState()).data).toEqual(
        { _id: "u1", name: "Alice" },
      );
    });

    await store.dispatch(authApi.endpoints.logoutUser.initiate());
    await vi.waitFor(() => {
      expect(
        authApi.endpoints.getUser.select()(store.getState()).data,
      ).toBeNull();
    });

    await store.dispatch(
      authApi.endpoints.loginShop.initiate({
        email: "s@b.com",
        password: "123456",
      }),
    );
    await vi.waitFor(() => {
      expect(
        authApi.endpoints.getSeller.select()(store.getState()).data,
      ).toEqual({ _id: "s1", name: "Shop" });
    });

    await store.dispatch(authApi.endpoints.logoutShop.initiate());
    await vi.waitFor(() => {
      expect(
        authApi.endpoints.getSeller.select()(store.getState()).data,
      ).toBeNull();
    });

    vi.stubGlobal("Request", OriginalRequest);
    vi.restoreAllMocks();
  });
});
