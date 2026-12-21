import { Link } from "react-router-dom";
import { ArrowRight, Banknote, Package, ShoppingBag } from "lucide-react";
import { useGetSellerQuery } from "@/store/api/authApi";
import { useGetShopProductsQuery } from "@/store/api/catalogApi";
import { useGetSellerOrdersQuery } from "@/store/api/sellerApi";
import { ROUTES } from "@/routes/paths";
import { SellerDashboardLayout } from "@/components/seller/SellerDashboardLayout";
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

export function ShopDashboardPage() {
  const { data: seller } = useGetSellerQuery();
  const shopId = seller?._id ?? "";

  const { data: orders = [] } = useGetSellerOrdersQuery(shopId, {
    skip: !shopId,
  });
  const { data: products = [] } = useGetShopProductsQuery(shopId, {
    skip: !shopId,
  });

  const availableBalance = (seller?.availableBalance ?? 0).toFixed(2);
  const recentOrders = orders.slice(0, 5);

  return (
    <SellerDashboardLayout
      title="Seller Dashboard"
      description="Overview of your store performance, orders, and inventory."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Available Balance
            </CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${availableBalance}</p>
            <Link
              to={ROUTES.DASHBOARD_WITHDRAW}
              className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
            >
              Withdraw Money <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              All Orders
            </CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{orders.length}</p>
            <Link
              to={ROUTES.DASHBOARD_ORDERS}
              className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
            >
              View Orders <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              All Products
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{products.length}</p>
            <Link
              to={ROUTES.DASHBOARD_PRODUCTS}
              className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
            >
              View Products <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Latest Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No orders yet.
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
                {recentOrders.map((order) => (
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
                          Details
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
