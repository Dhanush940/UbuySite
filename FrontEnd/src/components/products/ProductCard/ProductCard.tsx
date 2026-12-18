import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Heart, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store";
import { addToCart } from "@/store/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "@/store/slices/wishlistSlice";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Ratings } from "../Ratings";
import { ProductDetailsCard } from "../ProductDetailsCard";

interface ProductCardProps {
  product: Product;
  isEvent?: boolean;
}

export function ProductCard({ product, isEvent = false }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const isInWishlist = wishlistItems.some((item) => item._id === product._id);
  const detailUrl = isEvent
    ? `/product/${product._id}?isEvent=true`
    : `/product/${product._id}`;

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
    if (cartItems.some((item) => item._id === product._id)) {
      toast.error("Item is already in your cart");
      return;
    }
    if (product.stock < 1) {
      toast.error("Product is out of stock");
      return;
    }
    dispatch(addToCart({ ...product, qty: 1 }));
    toast.success("Added to cart");
  };

  return (
    <>
      <Card className="group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted/30">
          <Link to={detailUrl} className="block h-full w-full">
            <img
              src={product.images[0]?.url}
              alt={product.name}
              className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <div className="absolute right-2 top-2 flex flex-col gap-1.5">
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="h-8 w-8 rounded-full shadow-xs"
              onClick={handleToggleWishlist}
              aria-label={
                isInWishlist ? "Remove from wishlist" : "Add to wishlist"
              }
            >
              <Heart
                className={
                  isInWishlist ? "h-4 w-4 fill-rose-500 text-rose-500" : "h-4 w-4"
                }
              />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="h-8 w-8 rounded-full shadow-xs"
              onClick={() => setQuickViewOpen(true)}
              aria-label="Quick view"
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="h-8 w-8 rounded-full shadow-xs"
              onClick={handleAddToCart}
              aria-label="Add to cart"
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <CardContent className="flex flex-1 flex-col justify-between gap-3 p-4">
          <div className="space-y-1.5">
            <Link
              to={`/shop/preview/${product.shop?._id}`}
              className="text-xs font-medium text-primary hover:underline"
            >
              {product.shop?.name}
            </Link>
            <Link to={detailUrl} className="block">
              <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground hover:text-primary">
                {product.name}
              </h3>
            </Link>
            <Ratings rating={product.ratings ?? 0} />
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold">
                {formatCurrency(product.discountPrice)}
              </span>
              {product.originalPrice ? (
                <span className="text-xs text-muted-foreground line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              ) : null}
            </div>
            <Badge variant="secondary" className="text-[11px]">
              {product.sold_out} sold
            </Badge>
          </div>
        </CardContent>
      </Card>

      <ProductDetailsCard
        product={product}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
      />
    </>
  );
}
