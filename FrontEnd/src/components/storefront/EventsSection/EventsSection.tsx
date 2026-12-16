import type { EventItem } from "@/types";
import { EventCard } from "@/components/events/EventCard";

interface EventsSectionProps {
  events: EventItem[];
}

export function EventsSection({ events }: EventsSectionProps) {
  if (events.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold tracking-tight">Popular Events</h2>
      <EventCard event={events[0]} />
    </section>
  );
}
