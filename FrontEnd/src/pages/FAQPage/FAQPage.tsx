import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "What is your return policy?",
    answer:
      "If you are not satisfied with your purchase, we accept returns within 30 days of delivery. Contact support or submit a refund request from your order details page.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Sign in to your account, open your Profile, and select Orders to view real-time tracking updates for any order.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "You can reach our customer support team anytime at support@ubuy.example or through your order details page.",
  },
  {
    question: "Can I change or cancel my order?",
    answer:
      "Orders can be cancelled or modified before the seller ships them. Visit your order history to check the current status.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit/debit cards via Stripe, PayPal, and Cash on Delivery where available.",
  },
];

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-muted-foreground">
          Find answers to common questions about orders, shipping, and returns.
        </p>
      </div>

      <div className="divide-y rounded-xl border bg-card">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question} className="p-5">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left font-medium"
                aria-expanded={isOpen}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              {isOpen && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
