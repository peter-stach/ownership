"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SearchX, Loader2, Check, Ticket, ArrowRight, ShieldCheck, CalendarDays, MapPin } from "lucide-react";
import { PageHeader } from "@/components/demo/PageHeader";
import { EventCard } from "@/components/site/EventCard";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useTickets } from "@/components/demo/store";
import { events, categories, type TpamEvent } from "@/lib/tpamData";
import { formatUSD, cn } from "@/lib/utils";

type Phase = "confirm" | "processing" | "done";

export default function MarketplacePage() {
  const { buy } = useTickets();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [selected, setSelected] = useState<TpamEvent | null>(null);
  const [phase, setPhase] = useState<Phase>("confirm");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      const matchCat = category === "All" || e.category === category;
      const matchQ =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.league.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, category]);

  function openBuy(event: TpamEvent) {
    setSelected(event);
    setPhase("confirm");
  }

  function confirmBuy() {
    if (!selected) return;
    setPhase("processing");
    setTimeout(() => {
      buy(selected);
      setPhase("done");
    }, 1300);
  }

  const fee = selected ? Math.round(selected.priceFrom * 0.06) : 0;
  const total = selected ? selected.priceFrom + fee : 0;

  return (
    <div>
      <PageHeader
        title="Marketplace"
        description="Browse verified tickets to the biggest events across Slovakia — sport, concerts, theatre and festivals. Buy in a couple of clicks and your ticket is minted instantly."
      />

      {/* Controls */}
      <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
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
                <motion.span layoutId="mkt-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              ) : null}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm sm:w-72">
          <Search className="h-4 w-4 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, teams, artists…"
            className="w-full bg-transparent text-ink outline-none placeholder:text-ink-faint"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState onReset={() => { setQuery(""); setCategory("All"); }} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} cta="Buy" onAction={openBuy} />
          ))}
        </div>
      )}

      {/* Buy dialog */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-md">
          {selected ? (
            <AnimatePresence mode="wait">
              {phase !== "done" ? (
                <motion.div key="confirm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <DialogHeader>
                    <DialogTitle>Confirm your ticket</DialogTitle>
                    <DialogDescription>Secure checkout · buyer protection included</DialogDescription>
                  </DialogHeader>

                  <div className={cn("mt-2 overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br p-4", selected.gradient)}>
                    <p className="text-sm font-semibold text-white">{selected.title}</p>
                    <div className="mt-2 space-y-1 text-xs text-white/80">
                      <p className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {selected.date}</p>
                      <p className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {selected.venue}, {selected.city}</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 text-sm">
                    <Row label="Ticket price" value={formatUSD(selected.priceFrom)} />
                    <Row label="Service fee" value={formatUSD(fee)} />
                    <div className="my-1 h-px bg-white/8" />
                    <Row label="Total" value={formatUSD(total)} bold />
                  </div>

                  <button
                    onClick={confirmBuy}
                    disabled={phase === "processing"}
                    className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-bg transition-colors hover:bg-zinc-200 disabled:opacity-70"
                  >
                    {phase === "processing" ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Minting your ticket…</>
                    ) : (
                      <><Ticket className="h-4 w-4" /> Confirm & pay {formatUSD(total)}</>
                    )}
                  </button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.7rem] text-ink-faint">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-emerald" /> Issued as a verifiable token on-chain
                  </p>
                </motion.div>
              ) : (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-4 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="grid h-16 w-16 place-items-center rounded-full bg-brand-emerald/15 ring-1 ring-brand-emerald/40">
                    <Check className="h-8 w-8 text-brand-emerald" />
                  </motion.div>
                  <p className="mt-4 text-base font-semibold text-ink">You own it.</p>
                  <p className="mt-1 text-sm text-ink-muted">{selected.title} is now a verified token in your wallet.</p>
                  <div className="mt-5 flex w-full flex-col gap-2 sm:flex-row">
                    <Link href="/demo/tickets" className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-bg transition-colors hover:bg-zinc-200">
                      View my tickets <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button onClick={() => setSelected(null)} className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-sm font-medium text-ink transition-colors hover:bg-white/[0.08]">
                      Keep browsing
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={cn("text-ink-muted", bold && "font-medium text-ink")}>{label}</span>
      <span className={cn("font-mono text-ink", bold && "text-base font-semibold")}>{value}</span>
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.03]">
        <SearchX className="h-7 w-7 text-ink-faint" />
      </div>
      <p className="mt-5 text-base font-semibold text-ink">No events found</p>
      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">Try a different category or clear your search to see every event.</p>
      <button onClick={onReset} className="mt-6 inline-flex h-10 items-center rounded-full bg-white px-5 text-sm font-medium text-bg transition-colors hover:bg-zinc-200">
        Reset filters
      </button>
    </motion.div>
  );
}
