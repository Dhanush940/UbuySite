import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Country, State } from "country-state-city";
import { MapPin, ShoppingBag, Tag } from "lucide-react";
import { toast } from "sonner";
import { useAppSelector } from "@/store";
import { useGetUserQuery } from "@/store/api/authApi";
import { useLazyGetCouponValueQuery } from "@/store/api/checkoutApi";
import {
  shippingAddressSchema,
  type ShippingAddressFormValues,
} from "@/schemas/checkout";
import {
  calculateCouponDiscount,
  calculateOrderTotal,
  calculateShipping,
  calculateSubtotal,
  saveLatestOrderDraft,
} from "@/lib/checkout";
import { getApiErrorMessage } from "@/lib/error";
import { ROUTES } from "@/routes/paths";
import type { Address, CouponCode } from "@/types";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export function CheckoutPage() {
  const navigate = useNavigate();
  const { data: user } = useGetUserQuery();
  const cart = useAppSelector((state) => state.cart?.items ?? []);

  const [showSavedAddresses, setShowSavedAddresses] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<CouponCode | null>(null);
  const [triggerGetCoupon, { isFetching: isApplyingCoupon }] =
    useLazyGetCouponValueQuery();

  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ShippingAddressFormValues>({
    resolver: zodResolver(shippingAddressSchema),
    defaultValues: {
      country: "",
      city: "",
      address1: "",
      address2: "",
      zipCode: "",
    },
  });

  const selectedCountry = watch("country");
  const countries = Country.getAllCountries();
  const states = selectedCountry ? State.getStatesOfCountry(selectedCountry) : [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const subTotalPrice = calculateSubtotal(cart);
  const shipping = calculateShipping(subTotalPrice);
  const { discount: discountPrice } = calculateCouponDiscount(cart, appliedCoupon);
  const totalPrice = calculateOrderTotal(subTotalPrice, shipping, discountPrice);

  const handleSelectSavedAddress = (address: Address) => {
    setValue("country", address.country, { shouldValidate: true });
    setValue("city", address.city, { shouldValidate: true });
    setValue("address1", address.address1, { shouldValidate: true });
    setValue("address2", address.address2 ?? "", { shouldValidate: true });
    setValue("zipCode", String(address.zipCode), { shouldValidate: true });
  };

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = couponInput.trim();
    if (!trimmed) {
      toast.error("Please enter a coupon code");
      return;
    }

    try {
      const response = await triggerGetCoupon(trimmed).unwrap();
      const coupon = response.couponCode;

      if (!coupon) {
        toast.error("Coupon code doesn't exist!");
        setCouponInput("");
        return;
      }

      const result = calculateCouponDiscount(cart, coupon);
      if (!result.valid) {
        toast.error("Coupon code is not valid for items in your cart");
        setCouponInput("");
        return;
      }

      setAppliedCoupon(coupon);
      setCouponInput("");
      toast.success(`Coupon "${coupon.name}" applied!`);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to apply coupon"));
    }
  };

  const onSubmit = (values: ShippingAddressFormValues) => {
    saveLatestOrderDraft({
      cart,
      totalPrice,
      subTotalPrice,
      shipping,
      discountPrice,
      shippingAddress: {
        country: values.country,
        city: values.city,
        address1: values.address1,
        address2: values.address2 || undefined,
        zipCode: values.zipCode,
      },
      user,
    });
    navigate(ROUTES.PAYMENT);
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <ShoppingBag className="h-8 w-8 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Add some products to your cart before proceeding to checkout.
        </p>
        <Button asChild className="mt-6">
          <Link to={ROUTES.PRODUCTS}>Browse Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <CheckoutSteps active={1} />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                id="checkout-shipping-form"
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-name">Full Name</Label>
                    <Input
                      id="checkout-name"
                      value={user?.name ?? ""}
                      readOnly
                      className="bg-muted/50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-email">Email Address</Label>
                    <Input
                      id="checkout-email"
                      type="email"
                      value={user?.email ?? ""}
                      readOnly
                      className="bg-muted/50"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-phone">Phone Number</Label>
                    <Input
                      id="checkout-phone"
                      value={user?.phoneNumber ? String(user.phoneNumber) : ""}
                      readOnly
                      className="bg-muted/50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="zipCode">Zip / Postal Code</Label>
                    <Input
                      id="zipCode"
                      placeholder="e.g. 10001"
                      {...register("zipCode")}
                    />
                    {errors.zipCode && (
                      <p className="text-xs text-destructive">
                        {errors.zipCode.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="country">Country</Label>
                    <Controller
                      name="country"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={(value) => {
                            field.onChange(value);
                            setValue("city", "", { shouldValidate: false });
                          }}
                        >
                          <SelectTrigger id="country">
                            <SelectValue placeholder="Choose your country" />
                          </SelectTrigger>
                          <SelectContent>
                            {countries.map((item) => (
                              <SelectItem key={item.isoCode} value={item.isoCode}>
                                {item.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.country && (
                      <p className="text-xs text-destructive">
                        {errors.country.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="city">State / City</Label>
                    <Controller
                      name="city"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={!selectedCountry}
                        >
                          <SelectTrigger id="city">
                            <SelectValue placeholder="Choose your state / city" />
                          </SelectTrigger>
                          <SelectContent>
                            {states.map((item) => (
                              <SelectItem key={item.isoCode} value={item.isoCode}>
                                {item.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.city && (
                      <p className="text-xs text-destructive">
                        {errors.city.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="address1">Address Line 1</Label>
                    <Input
                      id="address1"
                      placeholder="Street address, P.O. box"
                      {...register("address1")}
                    />
                    {errors.address1 && (
                      <p className="text-xs text-destructive">
                        {errors.address1.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="address2">Address Line 2 (Optional)</Label>
                    <Input
                      id="address2"
                      placeholder="Apartment, suite, unit"
                      {...register("address2")}
                    />
                  </div>
                </div>

                {user?.addresses && user.addresses.length > 0 && (
                  <div className="pt-2">
                    <Button
                      type="button"
                      variant="link"
                      className="h-auto p-0"
                      onClick={() => setShowSavedAddresses((prev) => !prev)}
                    >
                      <MapPin className="h-4 w-4" />
                      {showSavedAddresses
                        ? "Hide saved addresses"
                        : "Choose from saved addresses"}
                    </Button>

                    {showSavedAddresses && (
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {user.addresses.map((addr, idx) => (
                          <Button
                            key={addr._id ?? idx}
                            type="button"
                            variant="outline"
                            onClick={() => handleSelectSavedAddress(addr)}
                            className="h-auto flex-col items-start p-3 text-left font-normal"
                          >
                            <p className="font-semibold">{addr.addressType}</p>
                            <p className="text-xs text-muted-foreground">
                              {addr.address1}
                              {addr.address2 ? `, ${addr.address2}` : ""}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {addr.city}, {addr.country} {addr.zipCode}
                            </p>
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${subTotalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Discount</span>
                  <span className="font-medium text-emerald-600">
                    {discountPrice > 0 ? `-$${discountPrice.toFixed(2)}` : "$0.00"}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between text-base font-bold">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <form onSubmit={handleApplyCoupon} className="space-y-2 pt-2">
                <Label htmlFor="coupon-code" className="text-xs text-muted-foreground">
                  Have a coupon code?
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="coupon-code"
                    placeholder="Coupon code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                  <Button
                    type="submit"
                    variant="outline"
                    disabled={isApplyingCoupon}
                  >
                    <Tag className="h-4 w-4" />
                    {isApplyingCoupon ? "..." : "Apply"}
                  </Button>
                </div>
                {appliedCoupon && (
                  <p className="text-xs text-emerald-600">
                    Applied: {appliedCoupon.name} ({appliedCoupon.value}% off)
                  </p>
                )}
              </form>

              <Button
                type="submit"
                form="checkout-shipping-form"
                className="w-full"
                size="lg"
              >
                Go to Payment
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
