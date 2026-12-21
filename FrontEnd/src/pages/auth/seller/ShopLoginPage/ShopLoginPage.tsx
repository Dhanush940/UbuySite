import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Store } from "lucide-react";
import { toast } from "sonner";
import { shopLoginSchema, type ShopLoginFormValues } from "@/schemas/auth";
import { useGetSellerQuery, useLoginShopMutation } from "@/store/api/authApi";
import { getApiErrorMessage } from "@/lib/error";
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
import { PasswordInput } from "@/components/ui/password-input";

export function ShopLoginPage() {
  const navigate = useNavigate();
  const { data: seller, isError: isSellerError } = useGetSellerQuery();
  const isSeller = !isSellerError && Boolean(seller);
  const [loginShop, { isLoading }] = useLoginShopMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShopLoginFormValues>({
    resolver: zodResolver(shopLoginSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (isSeller) {
      navigate("/dashboard", { replace: true });
    }
  }, [isSeller, navigate]);

  const onSubmit = async (values: ShopLoginFormValues) => {
    try {
      await loginShop(values).unwrap();
      toast.success("Shop login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Invalid shop credentials."));
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Store className="h-5 w-5" />
          </div>
          <CardTitle className="text-2xl font-bold">
            Sign in to your Shop
          </CardTitle>
          <CardDescription>
            Access your seller dashboard, products, and orders
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="shop-email">Shop Email</Label>
              <Input
                id="shop-email"
                type="email"
                autoComplete="email"
                placeholder="shop@example.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="shop-password">Password</Label>
              <PasswordInput
                id="shop-password"
                autoComplete="current-password"
                placeholder="••••••••"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign In to Shop
            </Button>
          </CardContent>
        </form>
        <CardFooter className="justify-center text-sm text-muted-foreground">
          New seller?{" "}
          <Link
            to="/shop-create"
            className="ml-1 font-medium text-primary hover:underline"
          >
            Register your shop
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
