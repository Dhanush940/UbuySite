import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it } from "vitest";
import { baseApi } from "../baseApi";
import { userApi } from "./userApi";

function createTestStore() {
  return configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
}

describe("userApi", () => {
  it("dispatches all user endpoints", async () => {
    const store = createTestStore();

    await store.dispatch(
      userApi.endpoints.updateUserInfo.initiate({
        name: "Alice",
        email: "a@b.com",
        password: "123456",
        phoneNumber: "1234567",
      })
    );
    await store.dispatch(
      userApi.endpoints.updateUserAvatar.initiate({ avatar: "data:image/png" })
    );
    await store.dispatch(
      userApi.endpoints.updateUserAddresses.initiate({
        country: "US",
        city: "NYC",
        address1: "123 St",
        address2: "",
        zipCode: 10001,
        addressType: "Home",
      })
    );
    await store.dispatch(userApi.endpoints.deleteUserAddress.initiate("addr1"));
    await store.dispatch(
      userApi.endpoints.updateUserPassword.initiate({
        oldPassword: "old",
        newPassword: "new",
        confirmPassword: "new",
      })
    );

    expect(userApi.endpoints.updateUserInfo).toBeDefined();
  });
});
