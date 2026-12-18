import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { ROUTES } from "@/routes/paths";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function OrderSuccessPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <CheckoutSteps active={3} />

      <Card className="mx-auto max-w-lg text-center">
        <CardContent className="flex flex-col items-center gap-4 py-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            Your order is successful!
          </h1>
          <p className="text-sm text-muted-foreground">
            Thank you for shopping with UBuy. We&apos;ve received your order and will
            notify you as soon as it ships.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Button asChild>
              <Link to={ROUTES.PROFILE}>View Orders</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to={ROUTES.HOME}>Continue Shopping</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
