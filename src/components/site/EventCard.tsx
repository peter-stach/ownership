"use client";

import { motion } from "framer-motion";
import { CalendarDays, MapPin, ShieldCheck, ArrowRight, Ticket } from "lucide-react";
import { type TpamEvent } from "@/lib/tpamData";
import { formatUSD, cn } from "@/lib/utils";

const tagTone: Record<string, string> = {
  "Selling fast": "border-brand-amber/40 bg-brand-amber/15 text-brand-amber",
  Popular: "border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan",
  Featured: "border-brand-violet/40 bg-brand-violet/15 text-brand-violet",
};

export function EventCard({
  event,
  index = 0,
  cta = "Buy tickets",
  onAction,
  compact = false,
}: {
  event: TpamEvent;
  index?: number;
  cta?: string;
  onAction?: (event: TpamEvent) => void;
  compact?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="glass glass-hover group flex h-full flex-col overflow-hidden p-0"
    >
      {/* Media band */}
      <div className={cn("relative overflow-hidden bg-gradient-to-br p-4", event.gradient, compact ? "h-24" : "h-32")}>
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 15%, rgba(255,255,255,0.28), transparent 45%)",
          }}
        />
        <div className="relative flex items-start justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-white backdrop-blur">
            {event.league}
          </span>
          {event.tag ? (
            <span className={cn("rounded-full border px-2.5 py-1 text-[0.66rem] font-medium", tagTone[event.tag])}>
              {event.tag}
            </span>
          ) : null}
        </div>
        {!compact ? (
          <div className="relative mt-3 flex items-end gap-2">
            <Ticket className="h-5 w-5 text-white/70" />
            <span className="text-sm font-medium text-white/80">{event.category}</span>
          </div>
        ) : null}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-semibold leading-snug text-ink">{event.title}</h3>

        <div className="mt-3 space-y-1.5 text-sm text-ink-muted">
          <p className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-ink-faint" /> {event.date}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-ink-faint" /> {event.venue}, {event.city}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-brand-emerald">
          <ShieldCheck className="h-3.5 w-3.5" />
          {event.listings} verified listings
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3">
          <div>
            <p className="text-[0.62rem] uppercase tracking-wide text-ink-faint">From</p>
            <p className="font-mono text-lg font-semibold text-ink">{formatUSD(event.priceFrom)}</p>
          </div>
          <button
            onClick={() => onAction?.(event)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-bg transition-colors hover:bg-zinc-200"
          >
            {cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
