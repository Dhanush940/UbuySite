import { Link } from "react-router-dom";
import { Eye, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useGetSellerQuery } from "@/store/api/authApi";
import { useGetShopProductsQuery } from "@/store/api/catalogApi";
import { useDeleteShopProductMutation } from "@/store/api/sellerApi";
import { getApiErrorMessage } from "@/lib/error";
import { ROUTES } from "@/routes/paths";
import { SellerDashboardLayout } from "@/components/seller/SellerDashboardLayout";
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

export function ShopAllProductsPage() {
  const { data: seller } = useGetSellerQuery();
  const { data: products = [], isLoading } = useGetShopProductsQuery(
    seller?._id ?? "",
    { skip: !seller?._id },
  );
  const [deleteProduct] = useDeleteShopProductMutation();

  const handleDelete = async (id: string, name: string) => {
    try {
      await deleteProduct(id).unwrap();
      toast.success(`Deleted ${name}`);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete product."));
    }
  };

  return (
    <SellerDashboardLayout
      title="All Products"
      description="Manage your store's product inventory."
      actions={
        <Button asChild size="sm">
          <Link to={ROUTES.DASHBOARD_CREATE_PRODUCT}>
            <Plus className="h-4 w-4" />
            Add Product
          </Link>
        </Button>
      }
    >
      <Card>
        <CardContent className="pt-6">
          {isLoading ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Loading products...
            </p>
          ) : products.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No products found.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Sold</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product._id}>
                    <TableCell className="font-medium">
                      {product.name}
                    </TableCell>
                    <TableCell>${product.discountPrice.toFixed(2)}</TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>{product.sold_out}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button asChild variant="ghost" size="icon">
                          <Link
                            to={`/product/${product._id}`}
                            aria-label={`View ${product.name}`}
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() =>
                            handleDelete(product._id, product.name)
                          }
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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
