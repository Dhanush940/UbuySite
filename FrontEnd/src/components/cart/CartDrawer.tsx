import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store";
import { removeFromCart, updateCartQuantity } from "@/store/slices/cartSlice";
import { calculateSubtotal } from "@/lib/checkout";
import { ROUTES } from "@/routes/paths";
import type { CartItem } from "@/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const EMPTY_CART_ITEMS: CartItem[] = [];

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart?.items ?? EMPTY_CART_ITEMS);
  const subtotal = calculateSubtotal(items);

  const handleDecrement = (id: string, currentQty: number) => {
    if (currentQty <= 1) return;
    dispatch(updateCartQuantity({ id, qty: currentQty - 1 }));
  };

  const handleIncrement = (id: string, currentQty: number, stock: number) => {
    if (stock > 0 && currentQty >= stock) {
      toast.error("Product stock limited!");
      return;
    }
    dispatch(updateCartQuantity({ id, qty: currentQty + 1 }));
  };

  const handleRemove = (id: string, name: string) => {
    dispatch(removeFromCart(id));
    toast.success(`Removed ${name} from cart`);
  };

  return (
    <Sheet open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <SheetContent side="right" className="flex flex-col p-0">
        <SheetHeader className="border-b px-5 py-4 pr-12">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            Cart ({items.length} {items.length === 1 ? "item" : "items"})
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review items in your shopping cart and adjust quantities.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <p className="text-base font-medium">Your cart is empty</p>
              <p className="text-sm text-muted-foreground">
                Add products to your cart to see them here.
              </p>
            </div>
            <Button asChild variant="outline" onClick={onClose}>
              <Link to={ROUTES.PRODUCTS}>Browse Products</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                {items.map((item) => {
                  const lineTotal = (item.discountPrice * item.qty).toFixed(2);
                  return (
                    <li key={item._id}>
                      <Card className="flex gap-3 p-3 shadow-none">
                        <Link
                          to={`/product/${item._id}`}
                          onClick={onClose}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-md bg-muted"
                        >
                          {item.images?.[0]?.url ? (
                            <img
                              src={item.images[0].url}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                              No img
                            </div>
                          )}
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item._id}`}
                              onClick={onClose}
                              className="line-clamp-2 text-sm font-medium hover:text-primary"
                            >
                              {item.name}
                            </Link>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                              onClick={() => handleRemove(item._id, item.name)}
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <p className="text-xs text-muted-foreground">
                            ${item.discountPrice.toFixed(2)} &times; {item.qty}
                          </p>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                disabled={item.qty <= 1}
                                onClick={() =>
                                  handleDecrement(item._id, item.qty)
                                }
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </Button>
                              <span className="w-7 text-center text-sm font-medium">
                                {item.qty}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() =>
                                  handleIncrement(
                                    item._id,
                                    item.qty,
                                    item.stock
                                  )
                                }
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </Button>
                            </div>

                            <span className="text-sm font-semibold text-foreground">
                              ${lineTotal}
                            </span>
                          </div>
                        </div>
                      </Card>
                    </li>
                  );
                })}
              </ul>
            </div>

            <SheetFooter className="border-t bg-background px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-base font-bold text-foreground">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping and discounts calculated at checkout.
              </p>
              <Separator className="my-1" />
              <Button asChild className="w-full" size="lg" onClick={onClose}>
                <Link to={ROUTES.CHECKOUT}>
                  Checkout Now (${subtotal.toFixed(2)})
                </Link>
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
