import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { useActivateShopMutation } from "@/store/api/authApi";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SellerActivationPage() {
  const { activation_token } = useParams<{ activation_token: string }>();
  const [activateShop] = useActivateShopMutation();
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );

  useEffect(() => {
    if (!activation_token) {
      setStatus("error");
      return;
    }

    let cancelled = false;
    activateShop({ activation_token })
      .unwrap()
      .then(() => {
        if (!cancelled) setStatus("success");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [activation_token, activateShop]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            {status === "loading" && (
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            )}
            {status === "success" && (
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            )}
            {status === "error" && (
              <XCircle className="h-6 w-6 text-destructive" />
            )}
          </div>
          <CardTitle>
            {status === "loading" && "Activating your shop..."}
            {status === "success" && "Shop activated!"}
            {status === "error" && "Activation link expired"}
          </CardTitle>
          <CardDescription>
            {status === "loading" && "Please wait while we verify your shop token."}
            {status === "success" &&
              "Your shop has been created successfully. You can now manage your store."}
            {status === "error" &&
              "Your activation token is invalid or has expired. Please register again."}
          </CardDescription>
        </CardHeader>
        {status !== "loading" && (
          <CardContent>
            <Button asChild>
              <Link to={status === "success" ? "/dashboard" : "/shop-create"}>
                {status === "success" ? "Go to Dashboard" : "Back to Shop Signup"}
              </Link>
            </Button>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
