import { useGetAllEventsQuery } from "@/store/api/catalogApi";
import { Loader } from "@/components/layout/Loader";
import { EventCard } from "@/components/events/EventCard";

export function EventsPage() {
  const { data: events = [], isLoading } = useGetAllEventsQuery();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight">All Events</h1>
      {events.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          No active events right now.
        </div>
      ) : (
        <div className="space-y-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
