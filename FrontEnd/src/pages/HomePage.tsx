import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/routes/paths";

export function HomePage() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <ShoppingBag className="h-7 w-7" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          UBuy Marketplace
        </h1>
        <p className="max-w-md text-muted-foreground">
          Revamped with React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, and
          Redux Toolkit.
        </p>
      </div>
      <Button asChild>
        <Link to={ROUTES.PRODUCTS}>
          Explore Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </section>
  );
}
