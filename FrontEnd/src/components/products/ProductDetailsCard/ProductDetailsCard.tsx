import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store";
import { addToCart } from "@/store/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "@/store/slices/wishlistSlice";
import { formatCurrency } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ProductDetailsCardProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductDetailsCard({
  product,
  open,
  onOpenChange,
}: ProductDetailsCardProps) {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const [count, setCount] = useState(1);

  const isInWishlist = wishlistItems.some((item) => item._id === product._id);

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product._id));
      toast.info("Removed from wishlist");
    } else {
      dispatch(addToWishlist(product));
      toast.success("Added to wishlist");
    }
  };

  const handleAddToCart = () => {
    const exists = cartItems.some((item) => item._id === product._id);
    if (exists) {
      toast.error("Item is already in your cart");
      return;
    }
    if (product.stock < count) {
      toast.error("Requested quantity exceeds available stock");
      return;
    }
    dispatch(addToCart({ ...product, qty: count }));
    toast.success("Added to cart");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="line-clamp-1 pr-6">{product.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg border bg-muted/30">
              <img
                src={product.images[0]?.url}
                alt={product.name}
                className="h-full w-full object-contain p-4"
              />
            </div>
            <Link
              to={`/shop/preview/${product.shop._id}`}
              onClick={() => onOpenChange(false)}
              className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
            >
              <Avatar className="h-10 w-10">
                <AvatarImage src={product.shop.avatar?.url} alt={product.shop.name} />
                <AvatarFallback>
                  {product.shop.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold text-primary">
                  {product.shop.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {product.sold_out} sold
                </p>
              </div>
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold">
                  {formatCurrency(product.discountPrice)}
                </span>
                {product.originalPrice ? (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => setCount((c) => Math.max(1, c - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-medium">{count}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      setCount((c) => Math.min(product.stock || 99, c + 1))
                    }
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={handleToggleWishlist}
                  aria-label={
                    isInWishlist ? "Remove from wishlist" : "Add to wishlist"
                  }
                >
                  <Heart
                    className={
                      isInWishlist
                        ? "h-5 w-5 fill-rose-500 text-rose-500"
                        : "h-5 w-5"
                    }
                  />
                </Button>
              </div>

              <Button
                type="button"
                className="w-full"
                onClick={handleAddToCart}
                disabled={product.stock < 1}
              >
                <ShoppingCart className="h-4 w-4" />
                {product.stock < 1 ? "Out of Stock" : "Add to Cart"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
