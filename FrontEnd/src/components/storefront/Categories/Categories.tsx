import { useNavigate } from "react-router-dom";
import { Gift, ShieldCheck, Tag, Truck } from "lucide-react";
import { brandingData } from "@/data/branding";
import { categoriesData } from "@/data/categories";
import { Card } from "@/components/ui/card";

const BRAND_ICONS = {
  truck: Truck,
  gift: Gift,
  tag: Tag,
  shield: ShieldCheck,
};

export function Categories() {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* Branding Perks */}
      <Card className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4">
        {brandingData.map((item) => {
          const Icon = BRAND_ICONS[item.iconName];
          return (
            <div key={item.id} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </Card>

      {/* Categories Grid */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {categoriesData.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() =>
                navigate(
                  `/products?category=${encodeURIComponent(category.title)}`
                )
              }
              className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border bg-card p-3 text-left shadow-xs transition-all hover:border-primary/40 hover:shadow-md"
            >
              <span className="line-clamp-2 text-xs font-semibold sm:text-sm">
                {category.title}
              </span>
              <img
                src={category.imageUrl}
                alt={category.title}
                className="h-14 w-14 shrink-0 rounded-lg object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
