import { useMemo } from "react";
import { useGetAllProductsQuery } from "@/store/api/catalogApi";
import { Loader } from "@/components/layout/Loader";
import { ProductCard } from "@/components/products/ProductCard";

export function BestSellingPage() {
  const { data: products = [], isLoading } = useGetAllProductsQuery();

  const sortedProducts = useMemo(
    () => [...products].sort((a, b) => b.sold_out - a.sold_out),
    [products]
  );

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight">Best Selling</h1>
      {sortedProducts.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          No products found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {sortedProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
