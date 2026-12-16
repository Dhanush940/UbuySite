import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Country, State } from "country-state-city";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store";
import { setUser } from "@/store/slices/authSlice";
import {
  useDeleteUserAddressMutation,
  useUpdateUserAddressesMutation,
} from "@/store/api/userApi";
import { addressSchema, type AddressFormValues } from "@/schemas/profile";
import { getApiErrorMessage } from "@/lib/error";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ADDRESS_TYPES = ["Default", "Home", "Office"] as const;

export function AddressBookTab() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const [open, setOpen] = useState(false);

  const [updateUserAddresses, { isLoading: isAdding }] =
    useUpdateUserAddressesMutation();
  const [deleteUserAddress] = useDeleteUserAddressMutation();

  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      country: "",
      city: "",
      address1: "",
      address2: "",
      zipCode: "",
      addressType: "",
    },
  });

  const selectedCountry = watch("country");
  const countries = Country.getAllCountries();
  const states = selectedCountry ? State.getStatesOfCountry(selectedCountry) : [];

  const onSubmit = async (values: AddressFormValues) => {
    try {
      const res = await updateUserAddresses(values).unwrap();
      dispatch(setUser(res.user));
      toast.success("Address added successfully!");
      reset();
      setOpen(false);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to add address."));
    }
  };

  const handleDelete = async (addressId?: string) => {
    if (!addressId) return;
    try {
      const res = await deleteUserAddress(addressId).unwrap();
      dispatch(setUser(res.user));
      toast.success("Address deleted.");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete address."));
    }
  };

  const addresses = user?.addresses ?? [];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle>Saved Addresses</CardTitle>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Add New
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Address</DialogTitle>
              <DialogDescription>
                Save a shipping address for faster checkout.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="addr-country">Country</Label>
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
                        <SelectTrigger id="addr-country">
                          <SelectValue placeholder="Choose country" />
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
                  <Label htmlFor="addr-city">State / City</Label>
                  <Controller
                    name="city"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={!selectedCountry}
                      >
                        <SelectTrigger id="addr-city">
                          <SelectValue placeholder="Choose state / city" />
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

              <div className="space-y-1.5">
                <Label htmlFor="addr-line1">Address Line 1</Label>
                <Input id="addr-line1" {...register("address1")} />
                {errors.address1 && (
                  <p className="text-xs text-destructive">
                    {errors.address1.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="addr-line2">Address Line 2 (Optional)</Label>
                <Input id="addr-line2" {...register("address2")} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="addr-zip">Zip / Postal Code</Label>
                  <Input id="addr-zip" {...register("zipCode")} />
                  {errors.zipCode && (
                    <p className="text-xs text-destructive">
                      {errors.zipCode.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="addr-type">Address Type</Label>
                  <Controller
                    name="addressType"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger id="addr-type">
                          <SelectValue placeholder="Choose type" />
                        </SelectTrigger>
                        <SelectContent>
                          {ADDRESS_TYPES.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.addressType && (
                    <p className="text-xs text-destructive">
                      {errors.addressType.message}
                    </p>
                  )}
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isAdding}>
                {isAdding ? "Saving..." : "Save Address"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>

      <CardContent>
        {addresses.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center">
            <MapPin className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              You have no saved addresses yet.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {addresses.map((addr, idx) => (
              <div
                key={addr._id ?? idx}
                className="flex items-center justify-between gap-4 rounded-lg border p-4"
              >
                <div className="space-y-1">
                  <Badge variant="secondary">{addr.addressType}</Badge>
                  <p className="text-sm font-medium">
                    {addr.address1}
                    {addr.address2 ? `, ${addr.address2}` : ""}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {addr.city}, {addr.country} {addr.zipCode}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={() => handleDelete(addr._id)}
                  aria-label={`Delete ${addr.addressType} address`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
