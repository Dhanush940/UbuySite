import type { Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";

interface BestDealsProps {
  products: Product[];
}

export function BestDeals({ products }: BestDealsProps) {
  const topProducts = [...products]
    .sort((a, b) => b.sold_out - a.sold_out)
    .slice(0, 5);

  if (topProducts.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold tracking-tight">Best Deals</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {topProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}
