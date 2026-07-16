"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventCard } from "@/components/site/EventCard";
import { Button } from "@/components/ui/Button";
import { events } from "@/lib/tpamData";

export function FeaturedEvents() {
  const router = useRouter();
  const featured = events.slice(0, 4);

  return (
    <section id="events" className="section scroll-mt-20">
      <div className="container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Featured events"
            title="Tickets that are provably real"
            description="Hand-picked events with verified allocations — straight from official leagues, venues and promoters."
            className="max-w-2xl"
          />
          <Button href="/demo" variant="secondary" size="md" className="hidden shrink-0 sm:inline-flex">
            View all events
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} onAction={() => router.push("/demo")} />
          ))}
        </div>
      </div>
    </section>
  );
}
