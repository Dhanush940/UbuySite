import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/routes/paths";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-primary/90 to-slate-900 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Multi-Vendor Marketplace
          </span>
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Best Collection for Home &amp; Everyday Living
          </h1>
          <p className="max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">
            Discover curated electronics, fashion, accessories, and daily deals
            from verified independent sellers — all in one modern marketplace.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-emerald-500 text-white hover:bg-emerald-600"
            >
              <Link to={ROUTES.PRODUCTS}>
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              <Link to={ROUTES.EVENTS}>Explore Events</Link>
            </Button>
          </div>
        </div>

        <div className="hidden justify-end lg:flex">
          <img
            src="https://themes.rslahmed.dev/rafcart/assets/images/banner-2.jpg"
            alt="Featured collection"
            className="max-h-80 w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/15"
          />
        </div>
      </div>
    </section>
  );
}
