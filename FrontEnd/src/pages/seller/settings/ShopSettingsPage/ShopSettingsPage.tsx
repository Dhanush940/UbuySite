import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Camera } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store";
import { setSeller } from "@/store/slices/authSlice";
import {
  useUpdateSellerInfoMutation,
  useUpdateShopAvatarMutation,
} from "@/store/api/sellerApi";
import {
  shopSettingsSchema,
  type ShopSettingsFormValues,
} from "@/schemas/seller";
import { getApiErrorMessage } from "@/lib/error";
import { SellerDashboardLayout } from "@/components/seller/SellerDashboardLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ShopSettingsPage() {
  const dispatch = useAppDispatch();
  const { seller } = useAppSelector((state) => state.auth);
  const [updateSellerInfo, { isLoading: isUpdating }] =
    useUpdateSellerInfoMutation();
  const [updateShopAvatar, { isLoading: isUpdatingAvatar }] =
    useUpdateShopAvatarMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ShopSettingsFormValues>({
    resolver: zodResolver(shopSettingsSchema),
    defaultValues: {
      name: seller?.name ?? "",
      description: seller?.description ?? "",
      address: seller?.address ?? "",
      phoneNumber: seller?.phoneNumber ? String(seller.phoneNumber) : "",
      zipCode: seller?.zipCode ? String(seller.zipCode) : "",
    },
  });

  useEffect(() => {
    if (seller) {
      reset({
        name: seller.name ?? "",
        description: seller.description ?? "",
        address: seller.address ?? "",
        phoneNumber: seller.phoneNumber ? String(seller.phoneNumber) : "",
        zipCode: seller.zipCode ? String(seller.zipCode) : "",
      });
    }
  }, [seller, reset]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== "string") return;
      try {
        const res = await updateShopAvatar({ avatar: reader.result }).unwrap();
        dispatch(setSeller(res.seller));
        toast.success("Shop avatar updated!");
      } catch (err) {
        toast.error(getApiErrorMessage(err, "Failed to update shop avatar."));
      }
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = async (values: ShopSettingsFormValues) => {
    try {
      const res = await updateSellerInfo(values).unwrap();
      dispatch(setSeller(res.shop));
      toast.success("Shop settings updated!");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update shop settings."));
    }
  };

  return (
    <SellerDashboardLayout
      title="Shop Settings"
      description="Update your store profile and contact details."
    >
      <Card>
        <CardContent className="space-y-6 pt-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-20 w-20 border">
                <AvatarImage src={seller?.avatar?.url} alt={seller?.name} />
                <AvatarFallback className="text-lg">
                  {seller?.name?.slice(0, 2).toUpperCase() || "S"}
                </AvatarFallback>
              </Avatar>
              <label
                htmlFor="shop-avatar-upload"
                className="absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border bg-background shadow-sm hover:bg-accent"
                aria-label="Upload shop avatar"
              >
                <Camera className="h-4 w-4" />
                <input
                  id="shop-avatar-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={isUpdatingAvatar}
                  onChange={handleAvatarChange}
                />
              </label>
            </div>
            <div>
              <p className="font-semibold">{seller?.name}</p>
              <p className="text-sm text-muted-foreground">{seller?.email}</p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <div className="space-y-1.5">
              <Label htmlFor="shop-name">Shop Name</Label>
              <Input id="shop-name" {...register("name")} />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="shop-desc">Description</Label>
              <Textarea id="shop-desc" rows={3} {...register("description")} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="shop-addr">Address</Label>
              <Input id="shop-addr" {...register("address")} />
              {errors.address && (
                <p className="text-xs text-destructive">
                  {errors.address.message}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="shop-phone">Phone Number</Label>
                <Input id="shop-phone" {...register("phoneNumber")} />
                {errors.phoneNumber && (
                  <p className="text-xs text-destructive">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="shop-zip">Zip Code</Label>
                <Input id="shop-zip" {...register("zipCode")} />
                {errors.zipCode && (
                  <p className="text-xs text-destructive">
                    {errors.zipCode.message}
                  </p>
                )}
              </div>
            </div>

            <Button type="submit" disabled={isUpdating}>
              {isUpdating ? "Saving..." : "Update Shop"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </SellerDashboardLayout>
  );
}
