import { useParams } from "react-router-dom";
import {
  useGetShopEventsQuery,
  useGetShopInfoQuery,
  useGetShopProductsQuery,
} from "@/store/api/catalogApi";
import { Loader } from "@/components/layout/Loader";
import { ProductCard } from "@/components/products/ProductCard";
import { Ratings } from "@/components/products/Ratings";
import { ShopProfileSidebar } from "@/components/shop/ShopProfileSidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ShopPreviewPage() {
  const { id = "" } = useParams<{ id: string }>();

  const { data: shop, isLoading: shopLoading } = useGetShopInfoQuery(id, {
    skip: !id,
  });
  const { data: products = [], isLoading: productsLoading } =
    useGetShopProductsQuery(id, { skip: !id });
  const { data: events = [], isLoading: eventsLoading } = useGetShopEventsQuery(
    id,
    { skip: !id },
  );

  if (shopLoading || productsLoading || eventsLoading) {
    return <Loader />;
  }

  if (!shop) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted-foreground">
        Shop not found.
      </div>
    );
  }

  const allReviews = products.flatMap((p) => p.reviews);
  const avgRating =
    allReviews.length > 0
      ? (
          allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
        ).toFixed(1)
      : "0";

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        <ShopProfileSidebar
          shop={shop}
          productCount={products.length}
          avgRating={avgRating}
        />

      <div className="lg:col-span-3">
        <Tabs defaultValue="products">
          <TabsList>
            <TabsTrigger value="products">
              Shop Products ({products.length})
            </TabsTrigger>
            <TabsTrigger value="events">
              Running Events ({events.length})
            </TabsTrigger>
            <TabsTrigger value="reviews">
              Shop Reviews ({allReviews.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="pt-4">
            {products.length === 0 ? (
              <p className="py-12 text-center text-muted-foreground">
                No products in this shop yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="events" className="pt-4">
            {events.length === 0 ? (
              <p className="py-12 text-center text-muted-foreground">
                No active events for this shop.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {events.map((event) => (
                  <ProductCard
                    key={event._id}
                    product={{ ...event, reviews: [] }}
                    isEvent
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="reviews" className="pt-4">
            <Card className="space-y-4 p-6">
              {allReviews.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No reviews for this shop yet.
                </p>
              ) : (
                allReviews.map((rev, idx) => (
                  <div
                    key={rev._id ?? idx}
                    className="flex gap-3 border-b pb-4 last:border-0 last:pb-0"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarImage
                        src={rev.user?.avatar?.url}
                        alt={rev.user?.name}
                      />
                      <AvatarFallback>
                        {rev.user?.name?.slice(0, 2).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          {rev.user?.name ?? "Customer"}
                        </span>
                        <Ratings rating={rev.rating} />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {rev.comment}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
