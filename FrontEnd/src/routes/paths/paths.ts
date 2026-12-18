export const ROUTES = {
  // Public storefront
  HOME: "/",
  PRODUCTS: "/products",
  PRODUCT_DETAILS: "/product/:id",
  BEST_SELLING: "/best-selling",
  EVENTS: "/events",
  FAQ: "/faq",
  ABOUT: "/about",
  CAREERS: "/careers",
  SHOP_PREVIEW: "/shop/preview/:id",

  // Auth
  LOGIN: "/login",
  SIGN_UP: "/sign-up",
  ACTIVATION: "/activation/:activation_token",
  SHOP_CREATE: "/shop-create",
  SHOP_LOGIN: "/shop-login",
  SHOP_ACTIVATION: "/shop/activation/:activation_token",

  // User protected
  CHECKOUT: "/checkout",
  PAYMENT: "/payment",
  ORDER_SUCCESS: "/order/success",
  PROFILE: "/profile",
  USER_ORDER_DETAILS: "/user/order/:id",
  TRACK_ORDER: "/user/track/order/:id",

  // Seller protected
  SHOP_HOME: "/shop/:id",
  SHOP_SETTINGS: "/settings",
  DASHBOARD: "/dashboard",
  DASHBOARD_CREATE_PRODUCT: "/dashboard-create-product",
  DASHBOARD_PRODUCTS: "/dashboard-products",
  DASHBOARD_CREATE_EVENT: "/dashboard-create-event",
  DASHBOARD_EVENTS: "/dashboard-events",
  DASHBOARD_ORDERS: "/dashboard-orders",
  DASHBOARD_REFUNDS: "/dashboard-refunds",
  DASHBOARD_ORDER_DETAILS: "/dashboard/order/:id",
  DASHBOARD_COUPONS: "/dashboard-coupouns",
  DASHBOARD_WITHDRAW: "/dashboard-withdraw-money",

  // Admin protected
  ADMIN_DASHBOARD: "/admin-dashboard",
  ADMIN_USERS: "/admin-users",
  ADMIN_SELLERS: "/admin-sellers",
  ADMIN_ORDERS: "/admin-orders",
  ADMIN_PRODUCTS: "/admin-products",
  ADMIN_EVENTS: "/admin-events",
  ADMIN_WITHDRAW_REQUESTS: "/admin-withdraw-request",
} as const;
