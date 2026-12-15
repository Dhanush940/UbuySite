import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Circle, Package } from "lucide-react";
import { useAppSelector } from "@/store";
import { useGetUserOrdersQuery } from "@/store/api/ordersApi";
import { ROUTES } from "@/routes/paths";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const DELIVERY_STEPS = [
  "Processing",
  "Transferred to delivery partner",
  "Shipping",
  "Received",
  "On the way",
  "Delivered",
] as const;

const REFUND_STEPS = ["Processing refund", "Refund Success"] as const;

export function TrackOrderPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAppSelector((state) => state.auth);
  const { data: orders = [], isLoading } = useGetUserOrdersQuery(
    user?._id ?? "",
    { skip: !user?._id }
  );

  const order = orders.find((o) => o._id === id);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-muted-foreground">
        Loading tracking information...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <Package className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
        <h1 className="text-xl font-bold">Order not found</h1>
        <Button asChild variant="outline" className="mt-4">
          <Link to={ROUTES.PROFILE}>Back to Profile</Link>
        </Button>
      </div>
    );
  }

  const isRefundFlow = REFUND_STEPS.includes(
    order.status as (typeof REFUND_STEPS)[number]
  );
  const steps = isRefundFlow ? REFUND_STEPS : DELIVERY_STEPS;
  const currentIndex = steps.findIndex((s) => s === order.status);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link to={`/user/order/${order._id}`}>
          <ArrowLeft className="h-4 w-4" />
          Back to Order Details
        </Link>
      </Button>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>
              Tracking Order #{order._id.slice(-8).toUpperCase()}
            </CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Placed on {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
          <Badge>{order.status}</Badge>
        </CardHeader>

        <CardContent className="pt-4">
          <ol className="space-y-4">
            {steps.map((step, index) => {
              const isCompleted = currentIndex >= index;
              return (
                <li key={step} className="flex items-center gap-3">
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-muted-foreground/40" />
                  )}
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isCompleted ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {step}
                  </span>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
