import type { CartItem, CouponCode, ShippingAddress, User } from "@/types";

export const LATEST_ORDER_STORAGE_KEY = "latestOrder";

export interface LatestOrderDraft {
  cart: CartItem[];
  totalPrice: number;
  subTotalPrice: number;
  shipping: number;
  discountPrice: number;
  shippingAddress: ShippingAddress;
  user: Partial<User> | null;
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((acc, item) => acc + item.qty * item.discountPrice, 0);
}

export function calculateShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return Math.min(subtotal * 0.1, 50);
}

export function calculateCouponDiscount(
  items: CartItem[],
  coupon: CouponCode | null
): { valid: boolean; discount: number; eligibleSubtotal: number } {
  if (!coupon) {
    return { valid: false, discount: 0, eligibleSubtotal: 0 };
  }

  const eligibleItems = items.filter((item) => item.shopId === coupon.shopId);
  if (eligibleItems.length === 0) {
    return { valid: false, discount: 0, eligibleSubtotal: 0 };
  }

  const eligibleSubtotal = calculateSubtotal(eligibleItems);
  const rawDiscount = (eligibleSubtotal * coupon.value) / 100;
  const discount =
    coupon.maxAmount && coupon.maxAmount > 0
      ? Math.min(rawDiscount, coupon.maxAmount)
      : rawDiscount;

  return {
    valid: true,
    discount: Number(discount.toFixed(2)),
    eligibleSubtotal,
  };
}

export function calculateOrderTotal(
  subtotal: number,
  shipping: number,
  discount: number
): number {
  return Number(Math.max(0, subtotal + shipping - discount).toFixed(2));
}

export function saveLatestOrderDraft(draft: LatestOrderDraft): void {
  try {
    localStorage.setItem(LATEST_ORDER_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadLatestOrderDraft(): LatestOrderDraft | null {
  try {
    const raw = localStorage.getItem(LATEST_ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LatestOrderDraft;
    if (!parsed || !Array.isArray(parsed.cart) || parsed.cart.length === 0) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearLatestOrderDraft(): void {
  try {
    localStorage.removeItem(LATEST_ORDER_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
