import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useGetAllProductsQuery } from "@/store/api/catalogApi";
import { Loader } from "@/components/layout/Loader";
import { ProductCard } from "@/components/products/ProductCard";
import { Badge } from "@/components/ui/badge";

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const search = searchParams.get("search") ?? "";
  const { data: products = [], isLoading } = useGetAllProductsQuery();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category
        ? product.category.toLowerCase() === category.toLowerCase()
        : true;
      const matchesSearch = search
        ? product.name.toLowerCase().includes(search.toLowerCase())
        : true;
      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight">
          {category || (search ? `Search: "${search}"` : "All Products")}
        </h1>
        {(category || search) && (
          <Badge
            variant="outline"
            className="cursor-pointer"
            onClick={() => setSearchParams({})}
          >
            Clear filters
          </Badge>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          No products found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
