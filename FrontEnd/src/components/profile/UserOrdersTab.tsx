import { Link } from "react-router-dom";
import { ArrowRight, Package, Truck } from "lucide-react";
import { useAppSelector } from "@/store";
import { useGetUserOrdersQuery } from "@/store/api/ordersApi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface UserOrdersTabProps {
  refundsOnly?: boolean;
}

export function UserOrdersTab({ refundsOnly = false }: UserOrdersTabProps) {
  const { user } = useAppSelector((state) => state.auth);
  const { data: orders = [], isLoading } = useGetUserOrdersQuery(
    user?._id ?? "",
    { skip: !user?._id }
  );

  const filteredOrders = refundsOnly
    ? orders.filter((order) => order.status === "Processing refund")
    : orders;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{refundsOnly ? "Refunds" : "My Orders"}</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Loading orders...
          </p>
        ) : filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <Package className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {refundsOnly
                ? "No refund requests found."
                : "You haven't placed any orders yet."}
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const itemCount = order.cart.reduce(
                  (sum, item) => sum + (item.qty || 1),
                  0
                );
                return (
                  <TableRow key={order._id}>
                    <TableCell className="font-mono text-xs">
                      {order._id.slice(-8).toUpperCase()}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          order.status === "Delivered"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{itemCount}</TableCell>
                    <TableCell className="font-medium">
                      ${order.totalPrice.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button asChild variant="ghost" size="sm">
                          <Link
                            to={`/user/track/order/${order._id}`}
                            aria-label={`Track order ${order._id}`}
                          >
                            <Truck className="h-4 w-4" />
                            Track
                          </Link>
                        </Button>
                        <Button asChild variant="outline" size="sm">
                          <Link
                            to={`/user/order/${order._id}`}
                            aria-label={`View order ${order._id}`}
                          >
                            Details
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
