import { useParams } from "react-router-dom";
import { useGetSellerQuery } from "@/store/api/authApi";
import {
  useGetShopEventsQuery,
  useGetShopInfoQuery,
  useGetShopProductsQuery,
} from "@/store/api/catalogApi";
import { ShopProfileSidebar } from "@/components/shop/ShopProfileSidebar";
import { ProductCard } from "@/components/products/ProductCard";
import { EventCard } from "@/components/events/EventCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ShopHomePage() {
  const { id } = useParams<{ id: string }>();
  const { data: seller } = useGetSellerQuery();
  const shopId = id ?? seller?._id ?? "";

  const { data: shop } = useGetShopInfoQuery(shopId, { skip: !shopId });
  const { data: products = [] } = useGetShopProductsQuery(shopId, {
    skip: !shopId,
  });
  const { data: events = [] } = useGetShopEventsQuery(shopId, {
    skip: !shopId,
  });

  const resolvedShop = shop ?? seller;
  const totalReviews = products.reduce(
    (sum, p) => sum + (p.reviews?.length ?? 0),
    0
  );
  const totalRating = products.reduce(
    (sum, p) =>
      sum + (p.reviews?.reduce((rSum, r) => rSum + r.rating, 0) ?? 0),
    0
  );
  const avgRating = (totalReviews > 0 ? totalRating / totalReviews : 0).toFixed(1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          {resolvedShop && (
            <ShopProfileSidebar
              shop={resolvedShop}
              productCount={products.length}
              avgRating={avgRating}
            />
          )}
        </div>

        <div className="lg:col-span-9">
          <Tabs defaultValue="products" className="space-y-6">
            <TabsList>
              <TabsTrigger value="products">
                Shop Products ({products.length})
              </TabsTrigger>
              <TabsTrigger value="events">
                Running Events ({events.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products">
              {products.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted-foreground">
                  No products in this shop yet.
                </p>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="events">
              {events.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted-foreground">
                  No active events for this shop.
                </p>
              ) : (
                <div className="space-y-6">
                  {events.map((event) => (
                    <EventCard key={event._id} event={event} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
