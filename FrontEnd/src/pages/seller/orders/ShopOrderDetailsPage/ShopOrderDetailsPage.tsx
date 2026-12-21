import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useGetSellerQuery } from "@/store/api/authApi";
import {
  useApproveOrderRefundMutation,
  useGetSellerOrdersQuery,
  useUpdateOrderStatusMutation,
} from "@/store/api/sellerApi";
import { getApiErrorMessage } from "@/lib/error";
import { ROUTES } from "@/routes/paths";
import { SellerDashboardLayout } from "@/components/seller/SellerDashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

const DELIVERY_STATUSES = [
  "Processing",
  "Transferred to delivery partner",
  "Shipping",
  "Received",
  "On the way",
  "Delivered",
] as const;

const REFUND_STATUSES = ["Processing refund", "Refund Success"] as const;

export function ShopOrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: seller } = useGetSellerQuery();
  const { data: orders = [], isLoading } = useGetSellerOrdersQuery(
    seller?._id ?? "",
    { skip: !seller?._id }
  );

  const [updateOrderStatus, { isLoading: isUpdating }] =
    useUpdateOrderStatusMutation();
  const [approveRefund, { isLoading: isRefunding }] =
    useApproveOrderRefundMutation();

  const order = orders.find((o) => o._id === id);
  const [status, setStatus] = useState<string>("");

  if (isLoading) {
    return (
      <SellerDashboardLayout title="Order Details">
        <p className="py-8 text-center text-sm text-muted-foreground">
          Loading order...
        </p>
      </SellerDashboardLayout>
    );
  }

  if (!order) {
    return (
      <SellerDashboardLayout title="Order Details">
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-sm text-muted-foreground">Order not found.</p>
            <Button asChild variant="outline" className="mt-4">
              <Link to={ROUTES.DASHBOARD_ORDERS}>Back to Orders</Link>
            </Button>
          </CardContent>
        </Card>
      </SellerDashboardLayout>
    );
  }

  const isRefundFlow =
    order.status === "Processing refund" || order.status === "Refund Success";
  const currentStatus = status || order.status;

  const handleStatusUpdate = async () => {
    try {
      if (isRefundFlow) {
        await approveRefund({ id: order._id, status: currentStatus }).unwrap();
      } else {
        await updateOrderStatus({
          id: order._id,
          status: currentStatus,
        }).unwrap();
      }
      toast.success("Order status updated!");
      navigate(ROUTES.DASHBOARD_ORDERS);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update order status."));
    }
  };

  return (
    <SellerDashboardLayout
      title={`Order #${order._id.slice(-8).toUpperCase()}`}
      description={`Placed on ${new Date(order.createdAt).toLocaleDateString()}`}
      actions={
        <Button asChild variant="outline" size="sm">
          <Link to={ROUTES.DASHBOARD_ORDERS}>
            <ArrowLeft className="h-4 w-4" />
            All Orders
          </Link>
        </Button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Items</CardTitle>
              <Badge>{order.status}</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.cart.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between gap-4 border-b pb-4 last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ${item.discountPrice.toFixed(2)} &times; {item.qty}
                    </p>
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
              <CardTitle className="text-base">Update Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={currentStatus} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(isRefundFlow ? REFUND_STATUSES : DELIVERY_STATUSES).map(
                    (opt) => (
                      <SelectItem key={opt} value={opt}>
                        {opt}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>

              <Button
                className="w-full"
                onClick={handleStatusUpdate}
                disabled={isUpdating || isRefunding}
              >
                {isUpdating || isRefunding ? "Updating..." : "Update Status"}
              </Button>

              <Separator />

              <div className="space-y-1 text-sm">
                <p className="font-medium">Shipping Address</p>
                <p className="text-muted-foreground">
                  {order.shippingAddress.address1}
                </p>
                <p className="text-muted-foreground">
                  {order.shippingAddress.city}, {order.shippingAddress.country}{" "}
                  {order.shippingAddress.zipCode}
                </p>
              </div>

              <Separator />

              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SellerDashboardLayout>
  );
}
