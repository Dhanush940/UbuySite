import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Package, RotateCcw, Truck } from "lucide-react";
import { toast } from "sonner";
import { useAppSelector } from "@/store";
import {
  useGetUserOrdersQuery,
  useRequestOrderRefundMutation,
} from "@/store/api/ordersApi";
import { getApiErrorMessage } from "@/lib/error";
import { ROUTES } from "@/routes/paths";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAppSelector((state) => state.auth);
  const { data: orders = [], isLoading } = useGetUserOrdersQuery(
    user?._id ?? "",
    { skip: !user?._id }
  );
  const [requestRefund, { isLoading: isRequestingRefund }] =
    useRequestOrderRefundMutation();

  const order = orders.find((o) => o._id === id);

  const handleRefund = async () => {
    if (!order) return;
    try {
      const res = await requestRefund({ orderId: order._id }).unwrap();
      toast.success(res.message || "Refund request submitted!");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to request refund."));
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-muted-foreground">
        Loading order details...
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

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Button asChild variant="ghost" size="sm" className="mb-2 -ml-2">
            <Link to={ROUTES.PROFILE}>
              <ArrowLeft className="h-4 w-4" />
              Back to Account
            </Link>
          </Button>
          <h1 className="text-2xl font-bold tracking-tight">
            Order #{order._id.slice(-8).toUpperCase()}
          </h1>
          <p className="text-sm text-muted-foreground">
            Placed on {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={order.status === "Delivered" ? "default" : "secondary"}>
            {order.status}
          </Badge>
          <Button asChild variant="outline" size="sm">
            <Link to={`/user/track/order/${order._id}`}>
              <Truck className="h-4 w-4" />
              Track Order
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.cart.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between gap-4 border-b pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                      {item.images?.[0]?.url ? (
                        <img
                          src={item.images[0].url}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ${item.discountPrice.toFixed(2)} &times; {item.qty}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold">
                    ${(item.discountPrice * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MapPin className="h-4 w-4" />
                Shipping &amp; Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-medium">Delivery Address</p>
                <p className="text-muted-foreground">
                  {order.shippingAddress.address1}
                  {order.shippingAddress.address2
                    ? `, ${order.shippingAddress.address2}`
                    : ""}
                </p>
                <p className="text-muted-foreground">
                  {order.shippingAddress.city}, {order.shippingAddress.country}{" "}
                  {order.shippingAddress.zipCode}
                </p>
              </div>

              <Separator />

              <div>
                <p className="font-medium">Payment</p>
                <p className="text-muted-foreground">
                  Method: {order.paymentInfo?.type || "N/A"}
                </p>
                <p className="text-muted-foreground">
                  Status: {order.paymentInfo?.status || "Not Paid"}
                </p>
              </div>

              <Separator />

              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </div>

              {order.status === "Delivered" && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleRefund}
                  disabled={isRequestingRefund}
                >
                  <RotateCcw className="h-4 w-4" />
                  {isRequestingRefund ? "Submitting..." : "Request Refund"}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
