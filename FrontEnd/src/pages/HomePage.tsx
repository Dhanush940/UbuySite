import {
  useGetAllEventsQuery,
  useGetAllProductsQuery,
} from "@/store/api/catalogApi";
import { Hero } from "@/components/storefront/Hero";
import { Categories } from "@/components/storefront/Categories";
import { BestDeals } from "@/components/storefront/BestDeals";
import { EventsSection } from "@/components/storefront/EventsSection";
import { FeaturedProducts } from "@/components/storefront/FeaturedProducts";
import { Sponsored } from "@/components/storefront/Sponsored";

export function HomePage() {
  const { data: products = [] } = useGetAllProductsQuery();
  const { data: events = [] } = useGetAllEventsQuery();

  return (
    <div className="pb-12">
      <Hero />
      <Categories />
      <BestDeals products={products} />
      <EventsSection events={events} />
      <FeaturedProducts products={products} />
      <Sponsored />
    </div>
  );
}
