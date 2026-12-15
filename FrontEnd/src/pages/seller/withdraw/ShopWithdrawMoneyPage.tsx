import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Banknote, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store";
import { setSeller } from "@/store/slices/authSlice";
import {
  useCreateWithdrawRequestMutation,
  useDeleteWithdrawMethodMutation,
  useUpdatePaymentMethodsMutation,
} from "@/store/api/sellerApi";
import {
  withdrawMethodSchema,
  type WithdrawMethodFormValues,
} from "@/schemas/seller";
import { getApiErrorMessage } from "@/lib/error";
import { SellerDashboardLayout } from "@/components/seller/SellerDashboardLayout";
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

export function ShopWithdrawMoneyPage() {
  const dispatch = useAppDispatch();
  const { seller } = useAppSelector((state) => state.auth);
  const [methodDialogOpen, setMethodDialogOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("50");

  const [updatePaymentMethods, { isLoading: isSavingMethod }] =
    useUpdatePaymentMethodsMutation();
  const [deleteWithdrawMethod] = useDeleteWithdrawMethodMutation();
  const [createWithdrawRequest, { isLoading: isWithdrawing }] =
    useCreateWithdrawRequestMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<WithdrawMethodFormValues>({
    resolver: zodResolver(withdrawMethodSchema),
    defaultValues: {
      bankName: "",
      bankCountry: "",
      bankSwiftCode: "",
      bankAccountNumber: "",
      bankHolderName: "",
      bankAddress: "",
    },
  });

  const availableBalance = seller?.availableBalance ?? 0;
  const withdrawMethod = seller?.withdrawMethod;

  const onSaveMethod = async (values: WithdrawMethodFormValues) => {
    try {
      const res = await updatePaymentMethods({
        withdrawMethod: values,
      }).unwrap();
      dispatch(setSeller(res.seller));
      toast.success("Withdraw method added!");
      reset();
      setMethodDialogOpen(false);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to save withdraw method."));
    }
  };

  const handleDeleteMethod = async () => {
    try {
      const res = await deleteWithdrawMethod().unwrap();
      dispatch(setSeller(res.seller));
      toast.success("Withdraw method removed.");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to remove withdraw method."));
    }
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(withdrawAmount);
    if (Number.isNaN(amount) || amount < 50 || amount > availableBalance) {
      toast.error(
        `Enter an amount between $50 and $${availableBalance.toFixed(2)}`
      );
      return;
    }

    try {
      await createWithdrawRequest({ amount }).unwrap();
      toast.success("Withdraw request submitted!");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to submit withdraw request."));
    }
  };

  return (
    <SellerDashboardLayout
      title="Withdraw Money"
      description="Manage your payout bank account and request withdrawals."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Banknote className="h-5 w-5 text-primary" />
              Available Balance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-3xl font-bold">${availableBalance.toFixed(2)}</p>

            {withdrawMethod ? (
              <form onSubmit={handleWithdraw} className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="withdraw-amount">Amount (Min $50)</Label>
                  <Input
                    id="withdraw-amount"
                    type="number"
                    min={50}
                    max={availableBalance}
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                  />
                </div>
                <Button type="submit" disabled={isWithdrawing}>
                  {isWithdrawing ? "Submitting..." : "Request Withdraw"}
                </Button>
              </form>
            ) : (
              <p className="text-sm text-muted-foreground">
                Add a withdraw method to request payouts.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle>Payout Method</CardTitle>
            {!withdrawMethod && (
              <Dialog
                open={methodDialogOpen}
                onOpenChange={setMethodDialogOpen}
              >
                <DialogTrigger asChild>
                  <Button size="sm">Add Method</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add Withdraw Method</DialogTitle>
                    <DialogDescription>
                      Enter your bank details for seller payouts.
                    </DialogDescription>
                  </DialogHeader>

                  <form
                    onSubmit={handleSubmit(onSaveMethod)}
                    className="space-y-3"
                    noValidate
                  >
                    <div className="space-y-1">
                      <Label htmlFor="bank-name">Bank Name</Label>
                      <Input id="bank-name" {...register("bankName")} />
                      {errors.bankName && (
                        <p className="text-xs text-destructive">
                          {errors.bankName.message}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-1">
                        <Label htmlFor="bank-country">Country</Label>
                        <Input id="bank-country" {...register("bankCountry")} />
                        {errors.bankCountry && (
                          <p className="text-xs text-destructive">
                            {errors.bankCountry.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="bank-swift">SWIFT Code</Label>
                        <Input id="bank-swift" {...register("bankSwiftCode")} />
                        {errors.bankSwiftCode && (
                          <p className="text-xs text-destructive">
                            {errors.bankSwiftCode.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="bank-acct">Account Number</Label>
                      <Input
                        id="bank-acct"
                        {...register("bankAccountNumber")}
                      />
                      {errors.bankAccountNumber && (
                        <p className="text-xs text-destructive">
                          {errors.bankAccountNumber.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="bank-holder">Account Holder Name</Label>
                      <Input
                        id="bank-holder"
                        {...register("bankHolderName")}
                      />
                      {errors.bankHolderName && (
                        <p className="text-xs text-destructive">
                          {errors.bankHolderName.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="bank-addr">Bank Address</Label>
                      <Input id="bank-addr" {...register("bankAddress")} />
                      {errors.bankAddress && (
                        <p className="text-xs text-destructive">
                          {errors.bankAddress.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSavingMethod}
                    >
                      {isSavingMethod ? "Saving..." : "Save Method"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </CardHeader>

          <CardContent>
            {withdrawMethod ? (
              <div className="flex items-start justify-between gap-4 rounded-lg border p-4">
                <div className="space-y-1 text-sm">
                  <p className="font-semibold">{withdrawMethod.bankName}</p>
                  <p className="text-muted-foreground">
                    Account: ****
                    {String(withdrawMethod.bankAccountNumber).slice(-4)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {withdrawMethod.bankHolderName} &bull;{" "}
                    {withdrawMethod.bankCountry}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={handleDeleteMethod}
                  aria-label="Delete withdraw method"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No payout method configured.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </SellerDashboardLayout>
  );
}
