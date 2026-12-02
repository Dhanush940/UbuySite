export interface MediaAsset {
  public_id?: string;
  url: string;
}

export interface Address {
  _id?: string;
  country: string;
  city: string;
  address1: string;
  address2?: string;
  zipCode: number | string;
  addressType: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phoneNumber?: number | string;
  role: "user" | "Admin" | string;
  avatar: MediaAsset;
  addresses: Address[];
  createdAt?: string;
}

export interface WithdrawMethod {
  bankName: string;
  bankCountry: string;
  bankSwiftCode: string;
  bankAccountNumber: number | string;
  bankHolderName: string;
  bankAddress: string;
}

export interface Shop {
  _id: string;
  name: string;
  email: string;
  description?: string;
  address: string;
  phoneNumber: number | string;
  zipCode: number | string;
  role: string;
  avatar: MediaAsset;
  availableBalance: number;
  withdrawMethod?: WithdrawMethod | null;
  createdAt?: string;
}

export interface Review {
  _id?: string;
  user: Partial<User>;
  rating: number;
  comment: string;
  productId: string;
  createdAt?: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  category: string;
  tags?: string;
  originalPrice?: number;
  discountPrice: number;
  stock: number;
  images: MediaAsset[];
  reviews: Review[];
  ratings?: number;
  shopId: string;
  shop: Shop;
  sold_out: number;
  createdAt?: string;
}

export interface EventItem {
  _id: string;
  name: string;
  description: string;
  category: string;
  start_Date: string;
  Finish_Date: string;
  status?: string;
  tags?: string;
  originalPrice?: number;
  discountPrice: number;
  stock: number;
  images: MediaAsset[];
  shopId: string;
  shop: Shop;
  sold_out: number;
  createdAt?: string;
}

export interface CartItem extends Product {
  qty: number;
}

export interface ShippingAddress {
  country: string;
  city: string;
  address1: string;
  address2?: string;
  zipCode: string;
}

export interface Order {
  _id: string;
  cart: CartItem[];
  shippingAddress: ShippingAddress;
  user: Partial<User>;
  totalPrice: number;
  status: string;
  paymentInfo?: {
    id?: string;
    status?: string;
    type?: string;
  };
  paidAt?: string;
  deliveredAt?: string;
  createdAt: string;
}

export interface CouponCode {
  _id: string;
  name: string;
  value: number;
  minAmount?: number;
  maxAmount?: number;
  shopId: string;
  selectedProduct?: string;
  createdAt?: string;
}

export interface WithdrawRequest {
  _id: string;
  seller: Shop;
  amount: number;
  status: string;
  createdAt: string;
  updatedAt?: string;
}
