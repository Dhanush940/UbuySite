import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckoutStepsProps {
  active: 1 | 2 | 3;
}

const STEPS = [
  { id: 1, label: "Shipping" },
  { id: 2, label: "Payment" },
  { id: 3, label: "Success" },
] as const;

export function CheckoutSteps({ active }: CheckoutStepsProps) {
  return (
    <nav aria-label="Checkout progress" className="mx-auto mb-8 max-w-xl">
      <ol className="flex items-center justify-between">
        {STEPS.map((step, index) => {
          const isCompleted = active > step.id;
          const isCurrent = active === step.id;

          return (
            <li key={step.id} className="flex flex-1 items-center">
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                    isCompleted || isCurrent
                      ? "bg-primary text-primary-foreground"
                      : "border bg-muted text-muted-foreground"
                  )}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : step.id}
                </span>
                <span
                  className={cn(
                    "text-sm font-medium",
                    isCompleted || isCurrent
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {step.label}
                </span>
              </div>

              {index < STEPS.length - 1 && (
                <div
                  className={cn(
                    "mx-3 h-0.5 flex-1",
                    active > step.id ? "bg-primary" : "bg-border"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
