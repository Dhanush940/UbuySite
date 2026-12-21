import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { Banknote, CreditCard, ShieldCheck, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "@/store";
import { useGetUserQuery } from "@/store/api/authApi";
import {
  useCreateOrderMutation,
  useGetStripeApiKeyQuery,
  useProcessStripePaymentMutation,
} from "@/store/api/checkoutApi";
import { clearCart } from "@/store/slices/cartSlice";
import {
  clearLatestOrderDraft,
  loadLatestOrderDraft,
  type LatestOrderDraft,
} from "@/lib/checkout";
import { getApiErrorMessage } from "@/lib/error";
import { PAYPAL_CLIENT_ID } from "@/config/env";
import { ROUTES } from "@/routes/paths";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type PaymentMethod = "card" | "paypal" | "cod";

const stripeElementOptions = {
  style: {
    base: {
      fontSize: "15px",
      color: "#18181b",
      "::placeholder": {
        color: "#71717a",
      },
    },
  },
};

function StripeCardForm({
  orderDraft,
  onSuccess,
}: {
  orderDraft: LatestOrderDraft;
  onSuccess: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const { data: user } = useGetUserQuery();
  const [cardholderName, setCardholderName] = useState(user?.name ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [processStripePayment] = useProcessStripePaymentMutation();
  const [createOrder] = useCreateOrderMutation();

  const handleCardPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) {
      toast.error("Stripe is still loading. Please try again.");
      return;
    }

    const cardElement = elements.getElement(CardNumberElement);
    if (!cardElement) {
      toast.error("Card input is not ready.");
      return;
    }

    setIsSubmitting(true);
    try {
      const paymentRes = await processStripePayment({
        amount: Math.round(orderDraft.totalPrice * 100),
      }).unwrap();

      const result = await stripe.confirmCardPayment(paymentRes.client_secret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: cardholderName || user?.name || undefined,
            email: user?.email || undefined,
          },
        },
      });

      if (result.error) {
        toast.error(result.error.message || "Card payment failed");
        return;
      }

      if (result.paymentIntent?.status === "succeeded") {
        await createOrder({
          cart: orderDraft.cart,
          shippingAddress: orderDraft.shippingAddress,
          user: user ?? orderDraft.user ?? {},
          totalPrice: orderDraft.totalPrice,
          paymentInfo: {
            id: result.paymentIntent.id,
            status: result.paymentIntent.status,
            type: "Credit Card",
          },
        }).unwrap();
        onSuccess();
      }
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Payment failed. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleCardPayment} className="space-y-4 pt-3">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cardholder-name">Name On Card</Label>
          <Input
            id="cardholder-name"
            required
            value={cardholderName}
            onChange={(e) => setCardholderName(e.target.value)}
            placeholder={user?.name ?? "Full name"}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Expiry Date</Label>
          <div className="flex h-10 items-center rounded-md border border-input bg-background px-3">
            <CardExpiryElement className="w-full" options={stripeElementOptions} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Card Number</Label>
          <div className="flex h-10 items-center rounded-md border border-input bg-background px-3">
            <CardNumberElement className="w-full" options={stripeElementOptions} />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label>CVC</Label>
          <div className="flex h-10 items-center rounded-md border border-input bg-background px-3">
            <CardCvcElement className="w-full" options={stripeElementOptions} />
          </div>
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting || !stripe} className="w-full sm:w-auto">
        {isSubmitting ? "Processing..." : `Pay $${orderDraft.totalPrice.toFixed(2)}`}
      </Button>
    </form>
  );
}

export function PaymentPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { data: user } = useGetUserQuery();
  const [orderDraft, setOrderDraft] = useState<LatestOrderDraft | null>(() =>
    loadLatestOrderDraft()
  );
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("card");

  const { data: stripeKeyData } = useGetStripeApiKeyQuery(undefined, {
    refetchOnFocus: false,
  });
  const [createOrder, { isLoading: isCreatingOrder }] = useCreateOrderMutation();

  const stripePromise = useMemo(
    () => (stripeKeyData?.stripeApikey ? loadStripe(stripeKeyData.stripeApikey) : null),
    [stripeKeyData?.stripeApikey]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    const draft = loadLatestOrderDraft();
    if (!draft) {
      navigate(ROUTES.CHECKOUT, { replace: true });
      return;
    }
    setOrderDraft(draft);
  }, [navigate]);

  if (!orderDraft) {
    return null;
  }

  const handleOrderSuccess = () => {
    dispatch(clearCart());
    clearLatestOrderDraft();
    toast.success("Order placed successfully!");
    navigate(ROUTES.ORDER_SUCCESS);
  };

  const handleCashOnDelivery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createOrder({
        cart: orderDraft.cart,
        shippingAddress: orderDraft.shippingAddress,
        user: user ?? orderDraft.user ?? {},
        totalPrice: orderDraft.totalPrice,
        paymentInfo: {
          type: "Cash On Delivery",
        },
      }).unwrap();
      handleOrderSuccess();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to place order."));
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <CheckoutSteps active={2} />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                Select Payment Method
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs
                value={selectedMethod}
                onValueChange={(value) => setSelectedMethod(value as PaymentMethod)}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="card" className="gap-2">
                    <CreditCard className="h-4 w-4" />
                    Card
                  </TabsTrigger>
                  <TabsTrigger value="paypal" className="gap-2">
                    <Wallet className="h-4 w-4" />
                    PayPal
                  </TabsTrigger>
                  <TabsTrigger value="cod" className="gap-2">
                    <Banknote className="h-4 w-4" />
                    Cash on Delivery
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="card" className="pt-4">
                  {stripePromise ? (
                    <Elements stripe={stripePromise}>
                      <StripeCardForm
                        orderDraft={orderDraft}
                        onSuccess={handleOrderSuccess}
                      />
                    </Elements>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Stripe payment is currently unavailable (API key not configured).
                      Please select PayPal or Cash on Delivery.
                    </p>
                  )}
                </TabsContent>

                <TabsContent value="paypal" className="pt-4">
                  <PayPalScriptProvider
                    options={{
                      clientId: PAYPAL_CLIENT_ID,
                      currency: "USD",
                    }}
                  >
                    <PayPalButtons
                      style={{ layout: "vertical" }}
                      createOrder={(_data, actions) =>
                        actions.order.create({
                          intent: "CAPTURE",
                          purchase_units: [
                            {
                              description: "UBuy Order",
                              amount: {
                                currency_code: "USD",
                                value: orderDraft.totalPrice.toFixed(2),
                              },
                            },
                          ],
                        })
                      }
                      onApprove={async (_data, actions) => {
                        if (!actions.order) return;
                        const details = await actions.order.capture();
                        try {
                          await createOrder({
                            cart: orderDraft.cart,
                            shippingAddress: orderDraft.shippingAddress,
                            user: user ?? orderDraft.user ?? {},
                            totalPrice: orderDraft.totalPrice,
                            paymentInfo: {
                              id: details.payer?.payer_id ?? details.id,
                              status: "succeeded",
                              type: "Paypal",
                            },
                          }).unwrap();
                          handleOrderSuccess();
                        } catch (err) {
                          toast.error(
                            getApiErrorMessage(err, "Failed to record PayPal order.")
                          );
                        }
                      }}
                    />
                  </PayPalScriptProvider>
                </TabsContent>

                <TabsContent value="cod" className="pt-4">
                  <form onSubmit={handleCashOnDelivery} className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Pay in cash when your order is delivered to your address.
                    </p>
                    <Button type="submit" disabled={isCreatingOrder}>
                      {isCreatingOrder ? "Confirming..." : "Confirm Order"}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">
                  ${orderDraft.subTotalPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">
                  ${orderDraft.shipping.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Discount</span>
                <span className="font-medium text-emerald-600">
                  {orderDraft.discountPrice > 0
                    ? `-$${orderDraft.discountPrice.toFixed(2)}`
                    : "$0.00"}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>${orderDraft.totalPrice.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
