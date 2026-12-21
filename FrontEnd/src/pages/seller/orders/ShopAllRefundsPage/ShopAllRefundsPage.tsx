import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useGetSellerQuery } from "@/store/api/authApi";
import { useGetSellerOrdersQuery } from "@/store/api/sellerApi";
import { SellerDashboardLayout } from "@/components/seller/SellerDashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function ShopAllRefundsPage() {
  const { data: seller } = useGetSellerQuery();
  const { data: orders = [], isLoading } = useGetSellerOrdersQuery(
    seller?._id ?? "",
    { skip: !seller?._id },
  );

  const refundOrders = orders.filter(
    (order) =>
      order.status === "Processing refund" || order.status === "Refund Success",
  );

  return (
    <SellerDashboardLayout
      title="Refund Requests"
      description="Review and process customer refund requests."
    >
      <Card>
        <CardContent className="pt-6">
          {isLoading ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Loading refunds...
            </p>
          ) : refundOrders.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No refund requests found.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {refundOrders.map((order) => (
                  <TableRow key={order._id}>
                    <TableCell className="font-mono text-xs">
                      {order._id.slice(-8).toUpperCase()}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{order.status}</Badge>
                    </TableCell>
                    <TableCell>
                      {order.cart.reduce((sum, i) => sum + (i.qty || 1), 0)}
                    </TableCell>
                    <TableCell>${order.totalPrice.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="outline" size="sm">
                        <Link to={`/dashboard/order/${order._id}`}>
                          Manage
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </SellerDashboardLayout>
  );
}
