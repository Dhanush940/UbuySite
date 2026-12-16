import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store";
import { addToCart } from "@/store/slices/cartSlice";
import { removeFromWishlist } from "@/store/slices/wishlistSlice";
import { ROUTES } from "@/routes/paths";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const EMPTY_WISHLIST_ITEMS: Product[] = [];

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function WishlistDrawer({ open, onClose }: WishlistDrawerProps) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(
    (state) => state.wishlist?.items ?? EMPTY_WISHLIST_ITEMS
  );

  const handleMoveToCart = (product: Product) => {
    if (product.stock < 1) {
      toast.error("Product is out of stock!");
      return;
    }
    dispatch(addToCart({ ...product, qty: 1 }));
    dispatch(removeFromWishlist(product._id));
    toast.success(`${product.name} moved to cart`);
  };

  const handleRemove = (id: string, name: string) => {
    dispatch(removeFromWishlist(id));
    toast.success(`Removed ${name} from wishlist`);
  };

  return (
    <Sheet open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <SheetContent side="right" className="flex flex-col p-0">
        <SheetHeader className="border-b px-5 py-4 pr-12">
          <SheetTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-500" />
            Wishlist ({items.length} {items.length === 1 ? "item" : "items"})
          </SheetTitle>
          <SheetDescription className="sr-only">
            View saved wishlist items and move them to your cart.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Heart className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <p className="text-base font-medium">Your wishlist is empty</p>
              <p className="text-sm text-muted-foreground">
                Save products you love and revisit them anytime.
              </p>
            </div>
            <Button asChild variant="outline" onClick={onClose}>
              <Link to={ROUTES.PRODUCTS}>Explore Products</Link>
            </Button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="space-y-3">
              {items.map((item) => (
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
                          aria-label={`Remove ${item.name} from wishlist`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-foreground">
                          ${item.discountPrice.toFixed(2)}
                        </span>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleMoveToCart(item)}
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
