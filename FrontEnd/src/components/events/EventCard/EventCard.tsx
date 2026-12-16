import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import type { EventItem } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store";
import { addToCart } from "@/store/slices/cartSlice";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CountDown } from "../CountDown";

interface EventCardProps {
  event: EventItem;
}

export function EventCard({ event }: EventCardProps) {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const handleAddToCart = () => {
    if (cartItems.some((item) => item._id === event._id)) {
      toast.error("Item is already in your cart");
      return;
    }
    if (event.stock < 1) {
      toast.error("Event item is out of stock");
      return;
    }
    dispatch(
      addToCart({
        ...event,
        reviews: [],
        qty: 1,
      })
    );
    toast.success("Added to cart");
  };

  return (
    <Card className="overflow-hidden p-6">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="aspect-[4/3] overflow-hidden rounded-lg bg-muted/30">
          <img
            src={event.images[0]?.url}
            alt={event.name}
            className="h-full w-full object-contain p-4"
          />
        </div>

        <div className="space-y-4">
          <Badge variant="secondary">{event.category}</Badge>
          <h3 className="text-2xl font-bold tracking-tight">{event.name}</h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {event.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold">
                {formatCurrency(event.discountPrice)}
              </span>
              {event.originalPrice ? (
                <span className="text-sm text-destructive line-through">
                  {formatCurrency(event.originalPrice)}
                </span>
              ) : null}
            </div>
            <span className="text-sm font-medium text-emerald-600">
              {event.sold_out} sold
            </span>
          </div>

          <CountDown finishDate={event.Finish_Date} />

          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="outline">
              <Link to={`/product/${event._id}?isEvent=true`}>
                See Details
              </Link>
            </Button>
            <Button type="button" onClick={handleAddToCart}>
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
