import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import {
  useGetAllEventsQuery,
  useGetAllProductsQuery,
  useGetShopProductsQuery,
} from "@/store/api/catalogApi";
import { useAppDispatch, useAppSelector } from "@/store";
import { addToCart } from "@/store/slices/cartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "@/store/slices/wishlistSlice";
import { formatCurrency } from "@/lib/utils";
import { Loader } from "@/components/layout/Loader";
import { ProductImageGallery } from "@/components/products/ProductImageGallery";
import { ProductInfoTabs } from "@/components/products/ProductInfoTabs";
import { SuggestedProducts } from "@/components/products/SuggestedProducts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const isEvent = searchParams.get("isEvent") === "true";

  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  const { data: products = [], isLoading: productsLoading } =
    useGetAllProductsQuery();
  const { data: events = [], isLoading: eventsLoading } =
    useGetAllEventsQuery();

  const item = isEvent
    ? events.find((e) => e._id === id)
    : products.find((p) => p._id === id);

  const shopId = item?.shop?._id ?? "";
  const { data: shopProducts = [] } = useGetShopProductsQuery(shopId, {
    skip: !shopId,
  });

  const [count, setCount] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCount(1);
  }, [id, isEvent]);

  if (productsLoading || eventsLoading) {
    return <Loader />;
  }

  if (!item) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted-foreground">
        Product not found.
      </div>
    );
  }

  const isInWishlist = wishlistItems.some((w) => w._id === item._id);
  const reviews = "reviews" in item ? item.reviews : [];

  const totalShopReviews = shopProducts.reduce(
    (acc, p) => acc + p.reviews.length,
    0,
  );
  const totalShopRating = shopProducts.reduce(
    (acc, p) => acc + p.reviews.reduce((sum, r) => sum + r.rating, 0),
    0,
  );
  const avgShopRating =
    totalShopReviews > 0
      ? (totalShopRating / totalShopReviews).toFixed(1)
      : "0";

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(item._id));
      toast.info("Removed from wishlist");
    } else {
      dispatch(addToWishlist({ ...item, reviews }));
      toast.success("Added to wishlist");
    }
  };

  const handleAddToCart = () => {
    if (cartItems.some((c) => c._id === item._id)) {
      toast.error("Item is already in your cart");
      return;
    }
    if (item.stock < count) {
      toast.error("Requested quantity exceeds available stock");
      return;
    }
    dispatch(addToCart({ ...item, reviews, qty: count }));
    toast.success("Added to cart");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductImageGallery
          key={item._id}
          images={item.images}
          alt={item.name}
        />

        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {item.name}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold">
              {formatCurrency(item.discountPrice)}
            </span>
            {item.originalPrice ? (
              <span className="text-base text-destructive line-through">
                {formatCurrency(item.originalPrice)}
              </span>
            ) : null}
          </div>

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
                  setCount((c) => Math.min(item.stock || 99, c + 1))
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
            size="lg"
            className="w-full sm:w-auto"
            onClick={handleAddToCart}
            disabled={item.stock < 1}
          >
            <ShoppingCart className="h-4 w-4" />
            {item.stock < 1 ? "Out of Stock" : "Add to Cart"}
          </Button>

          <Card className="flex items-center justify-between p-4">
            <Link
              to={`/shop/preview/${item.shop._id}`}
              className="flex items-center gap-3"
            >
              <Avatar className="h-11 w-11">
                <AvatarImage src={item.shop.avatar?.url} alt={item.shop.name} />
                <AvatarFallback>
                  {item.shop.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-primary">{item.shop.name}</p>
                <p className="text-xs text-muted-foreground">
                  ({avgShopRating}/5) Ratings
                </p>
              </div>
            </Link>
            <Button asChild variant="outline" size="sm">
              <Link to={`/shop/preview/${item.shop._id}`}>Visit Shop</Link>
            </Button>
          </Card>
        </div>
      </div>

        <ProductInfoTabs
          description={item.description}
          reviews={reviews}
          shop={item.shop}
          totalShopProducts={shopProducts.length}
          totalShopReviews={totalShopReviews}
        />

      {!isEvent && (
        <SuggestedProducts
          products={products}
          category={item.category}
          excludeId={item._id}
        />
      )}
    </div>
  );
}
