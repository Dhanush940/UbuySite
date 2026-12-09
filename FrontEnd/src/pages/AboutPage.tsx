import { Link } from "react-router-dom";
import { Globe, ShieldCheck, Store, Users } from "lucide-react";
import { ROUTES } from "@/routes/paths";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const HIGHLIGHTS = [
  {
    icon: Store,
    title: "Empowering Independent Sellers",
    description:
      "We give local and global merchants the storefront, inventory, and payout tools they need to grow online.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted & Secure Shopping",
    description:
      "Every transaction is protected with industry-standard payment processing and transparent order tracking.",
  },
  {
    icon: Globe,
    title: "Curated Variety",
    description:
      "From electronics and laptops to fashion, beauty, and home essentials — all in one marketplace.",
  },
  {
    icon: Users,
    title: "Customer-First Support",
    description:
      "Clear return policies, verified buyer reviews, and responsive support for every order.",
  },
];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          About UBuy
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          UBuy is a modern multi-vendor marketplace built to connect discerning
          shoppers with independent brands and verified sellers worldwide.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-muted/40 p-8 text-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Ready to explore or sell?</h2>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground">
            Browse thousands of products or launch your own shop on UBuy in
            minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to={ROUTES.PRODUCTS}>Browse Products</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to={ROUTES.SHOP_CREATE}>Become a Seller</Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
