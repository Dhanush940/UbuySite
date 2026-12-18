import type { Review, Shop } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Ratings } from "../Ratings";

interface ProductInfoTabsProps {
  description: string;
  reviews: Review[];
  shop: Shop;
  totalShopProducts: number;
  totalShopReviews: number;
}

export function ProductInfoTabs({
  description,
  reviews,
  shop,
  totalShopProducts,
  totalShopReviews,
}: ProductInfoTabsProps) {
  return (
    <Tabs defaultValue="details" className="w-full">
      <TabsList>
        <TabsTrigger value="details">Product Details</TabsTrigger>
        <TabsTrigger value="reviews">
          Product Reviews ({reviews.length})
        </TabsTrigger>
        <TabsTrigger value="seller">Seller Information</TabsTrigger>
      </TabsList>

      <TabsContent value="details" className="pt-4">
        <Card className="p-6">
          <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </Card>
      </TabsContent>

      <TabsContent value="reviews" className="pt-4">
        <Card className="space-y-4 p-6">
          {reviews.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No reviews for this product yet.
            </p>
          ) : (
            reviews.map((rev, idx) => (
              <div
                key={rev._id ?? idx}
                className="flex gap-3 border-b pb-4 last:border-0 last:pb-0"
              >
                <Avatar className="h-9 w-9">
                  <AvatarImage src={rev.user?.avatar?.url} alt={rev.user?.name} />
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
                  <p className="text-sm text-muted-foreground">{rev.comment}</p>
                </div>
              </div>
            ))
          )}
        </Card>
      </TabsContent>

      <TabsContent value="seller" className="pt-4">
        <Card className="grid gap-6 p-6 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="font-semibold">{shop.name}</h3>
            <p className="text-sm text-muted-foreground">
              {shop.description || "Verified UBuy marketplace seller."}
            </p>
          </div>
          <div className="space-y-1.5 text-sm">
            <p>
              <span className="font-medium">Joined on:</span>{" "}
              {shop.createdAt?.slice(0, 10) ?? "—"}
            </p>
            <p>
              <span className="font-medium">Total Products:</span>{" "}
              {totalShopProducts}
            </p>
            <p>
              <span className="font-medium">Total Reviews:</span>{" "}
              {totalShopReviews}
            </p>
          </div>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
