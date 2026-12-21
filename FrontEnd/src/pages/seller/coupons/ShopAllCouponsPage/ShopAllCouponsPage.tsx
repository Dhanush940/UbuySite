import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useGetSellerQuery } from "@/store/api/authApi";
import {
  useCreateCouponCodeMutation,
  useDeleteCouponCodeMutation,
  useGetShopCouponsQuery,
} from "@/store/api/sellerApi";
import {
  createCouponSchema,
  type CreateCouponFormValues,
} from "@/schemas/seller";
import { getApiErrorMessage } from "@/lib/error";
import { SellerDashboardLayout } from "@/components/seller/SellerDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function ShopAllCouponsPage() {
  const { data: seller } = useGetSellerQuery();
  const [open, setOpen] = useState(false);

  const { data: coupons = [], isLoading } = useGetShopCouponsQuery(
    seller?._id ?? "",
    { skip: !seller?._id }
  );
  const [createCoupon, { isLoading: isCreating }] =
    useCreateCouponCodeMutation();
  const [deleteCoupon] = useDeleteCouponCodeMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCouponFormValues>({
    resolver: zodResolver(createCouponSchema),
    defaultValues: {
      name: "",
      value: "",
      minAmount: "",
      maxAmount: "",
      selectedProduct: "",
    },
  });

  const onSubmit = async (values: CreateCouponFormValues) => {
    if (!seller?._id) return;
    try {
      await createCoupon({
        name: values.name,
        value: Number(values.value),
        minAmount: values.minAmount ? Number(values.minAmount) : undefined,
        maxAmount: values.maxAmount ? Number(values.maxAmount) : undefined,
        selectedProduct: values.selectedProduct || undefined,
        shopId: seller._id,
      }).unwrap();
      toast.success("Coupon code created!");
      reset();
      setOpen(false);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to create coupon."));
    }
  };

  const handleDelete = async (id: string, name: string) => {
    try {
      await deleteCoupon(id).unwrap();
      toast.success(`Deleted coupon ${name}`);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete coupon."));
    }
  };

  return (
    <SellerDashboardLayout
      title="Discount Codes"
      description="Create and manage promotional coupon codes."
      actions={
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Create Coupon
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create Coupon Code</DialogTitle>
              <DialogDescription>
                Add a percentage discount code for your customers.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >
              <div className="space-y-1.5">
                <Label htmlFor="coupon-name">Coupon Code</Label>
                <Input
                  id="coupon-name"
                  placeholder="e.g. SAVE20"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="coupon-value">Discount Percentage (%)</Label>
                <Input
                  id="coupon-value"
                  type="number"
                  placeholder="e.g. 20"
                  {...register("value")}
                />
                {errors.value && (
                  <p className="text-xs text-destructive">
                    {errors.value.message}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="coupon-min">Min Amount (Optional)</Label>
                  <Input
                    id="coupon-min"
                    type="number"
                    {...register("minAmount")}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="coupon-max">Max Amount (Optional)</Label>
                  <Input
                    id="coupon-max"
                    type="number"
                    {...register("maxAmount")}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isCreating}>
                {isCreating ? "Creating..." : "Create Coupon"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      }
    >
      <Card>
        <CardContent className="pt-6">
          {isLoading ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Loading coupons...
            </p>
          ) : coupons.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No coupon codes yet.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Discount</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {coupons.map((coupon) => (
                  <TableRow key={coupon._id}>
                    <TableCell className="font-mono font-medium">
                      {coupon.name}
                    </TableCell>
                    <TableCell>{coupon.value}%</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => handleDelete(coupon._id, coupon.name)}
                        aria-label={`Delete ${coupon.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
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
