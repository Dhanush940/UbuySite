import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, Store, Upload } from "lucide-react";
import { toast } from "sonner";
import { shopCreateSchema, type ShopCreateFormValues } from "@/schemas/auth";
import { useRegisterShopMutation } from "@/store/api/authApi";
import { useAppSelector } from "@/store";
import { getApiErrorMessage } from "@/lib/error";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ShopCreatePage() {
  const navigate = useNavigate();
  const { isSeller } = useAppSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [avatar, setAvatar] = useState<string>("");
  const [registerShop, { isLoading }] = useRegisterShopMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ShopCreateFormValues>({
    resolver: zodResolver(shopCreateSchema),
    defaultValues: {
      name: "",
      email: "",
      phoneNumber: "",
      address: "",
      zipCode: "",
      password: "",
    },
  });

  useEffect(() => {
    if (isSeller) {
      navigate("/dashboard", { replace: true });
    }
  }, [isSeller, navigate]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.readyState === 2 && typeof reader.result === "string") {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = async (values: ShopCreateFormValues) => {
    if (!avatar) {
      toast.error("Please upload a shop logo/avatar.");
      return;
    }
    try {
      const res = await registerShop({ ...values, avatar }).unwrap();
      toast.success(res.message || "Check your email to activate your shop!");
      reset();
      setAvatar("");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Shop registration failed."));
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Store className="h-5 w-5" />
          </div>
          <CardTitle className="text-2xl font-bold">
            Register as a Seller
          </CardTitle>
          <CardDescription>
            Create your shop to start selling on UBuy
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="shop-name">Shop Name</Label>
                <Input
                  id="shop-name"
                  placeholder="Acme Store"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="shop-phone">Phone Number</Label>
                <Input
                  id="shop-phone"
                  type="tel"
                  placeholder="1234567890"
                  {...register("phoneNumber")}
                />
                {errors.phoneNumber && (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="shop-email">Email address</Label>
              <Input
                id="shop-email"
                type="email"
                placeholder="shop@example.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="shop-address">Address</Label>
                <Input
                  id="shop-address"
                  placeholder="123 Market St"
                  {...register("address")}
                />
                {errors.address && (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.address.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="shop-zip">Zip Code</Label>
                <Input
                  id="shop-zip"
                  placeholder="10001"
                  {...register("zipCode")}
                />
                {errors.zipCode && (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.zipCode.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="shop-password">Password</Label>
              <div className="relative">
                <Input
                  id="shop-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pr-10"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 pt-1">
              <Avatar className="h-11 w-11 border">
                <AvatarImage src={avatar} alt="Shop avatar preview" />
                <AvatarFallback>
                  <Store className="h-5 w-5 text-muted-foreground" />
                </AvatarFallback>
              </Avatar>
              <Label
                htmlFor="shop-avatar-upload"
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border bg-background px-3 py-2 text-xs font-medium shadow-xs hover:bg-accent"
              >
                <Upload className="h-3.5 w-3.5" />
                Upload Shop Logo
                <input
                  id="shop-avatar-upload"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleAvatarChange}
                />
              </Label>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              Create Shop
            </Button>
          </CardContent>
        </form>
        <CardFooter className="justify-center text-sm text-muted-foreground">
          Already have a shop?{" "}
          <Link
            to="/shop-login"
            className="ml-1 font-medium text-primary hover:underline"
          >
            Sign In
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
