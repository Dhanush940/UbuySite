import type { Shop } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";

interface ShopProfileSidebarProps {
  shop: Shop;
  productCount: number;
  avgRating: string;
}

export function ShopProfileSidebar({
  shop,
  productCount,
  avgRating,
}: ShopProfileSidebarProps) {
  return (
    <Card className="h-fit space-y-5 p-6 lg:col-span-1">
      <div className="flex flex-col items-center gap-3 text-center">
        <Avatar className="h-24 w-24 border">
          <AvatarImage src={shop.avatar?.url} alt={shop.name} />
          <AvatarFallback className="text-xl">
            {shop.name.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <h1 className="text-xl font-bold">{shop.name}</h1>
        {shop.description && (
          <p className="text-xs text-muted-foreground">{shop.description}</p>
        )}
      </div>

      <div className="space-y-3 border-t pt-4 text-sm">
        <div>
          <p className="font-medium">Address</p>
          <p className="text-muted-foreground">{shop.address}</p>
        </div>
        <div>
          <p className="font-medium">Phone Number</p>
          <p className="text-muted-foreground">{shop.phoneNumber}</p>
        </div>
        <div>
          <p className="font-medium">Total Products</p>
          <p className="text-muted-foreground">{productCount}</p>
        </div>
        <div>
          <p className="font-medium">Shop Ratings</p>
          <p className="text-muted-foreground">{avgRating}/5</p>
        </div>
        <div>
          <p className="font-medium">Joined On</p>
          <p className="text-muted-foreground">
            {shop.createdAt?.slice(0, 10) ?? "—"}
          </p>
        </div>
      </div>
    </Card>
  );
}
