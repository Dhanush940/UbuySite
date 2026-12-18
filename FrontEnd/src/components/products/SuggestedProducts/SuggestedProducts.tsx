import type { Product } from "@/types";
import { ProductCard } from "../ProductCard";

interface SuggestedProductsProps {
  products: Product[];
  category: string;
  excludeId: string;
}

export function SuggestedProducts({
  products,
  category,
  excludeId,
}: SuggestedProductsProps) {
  const related = products
    .filter((p) => p.category === category && p._id !== excludeId)
    .slice(0, 5);

  if (related.length === 0) return null;

  return (
    <section className="space-y-6 border-t pt-10">
      <h2 className="text-2xl font-bold tracking-tight">Related Products</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {related.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}
