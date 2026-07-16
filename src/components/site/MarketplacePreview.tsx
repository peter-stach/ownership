"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Radio } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventCard } from "@/components/site/EventCard";
import { Button } from "@/components/ui/Button";
import { events, categories } from "@/lib/tpamData";
import { cn } from "@/lib/utils";

export function MarketplacePreview() {
  const router = useRouter();
  const [category, setCategory] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(
    () => (category === "All" ? events : events.filter((e) => e.category === category)),
    [category],
  );

  return (
    <section id="marketplace" className="section scroll-mt-20">
      <div className="container">
        <SectionHeading
          eyebrow="Live marketplace"
          title="Explore the marketplace"
          description="Hundreds of active listings across sports, concerts, theatre, musicals and festivals — updated in real time."
        />

        {/* Live + filters */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-emerald/25 bg-brand-emerald/10 px-3 py-1.5 text-xs font-medium text-brand-emerald">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            Live · {filtered.reduce((s, e) => s + e.listings, 0)} listings
          </span>

          <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  category === c ? "text-white" : "text-ink-muted hover:text-ink",
                )}
              >
                {category === c ? (
                  <motion.span
                    layoutId="market-pill"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((event, i) => (
              <motion.div key={event.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <EventCard event={event} index={i} onAction={() => router.push("/demo")} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/demo" size="lg">
            Open the marketplace
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
