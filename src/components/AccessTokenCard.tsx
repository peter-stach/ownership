"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  ShieldCheck,
  Wallet,
  Ticket,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { ownershipTimeline } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const kindDot: Record<string, string> = {
  issue: "bg-brand-violet",
  purchase: "bg-brand-cyan",
  transfer: "bg-brand-indigo",
  resale: "bg-brand-emerald",
  checkin: "bg-brand-amber",
};

/**
 * The hero product mockup: a premium "VIP Seat Token" card that showcases
 * ownership, verification, resale price, royalty and lifecycle history.
 */
export function AccessTokenCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      style={{ perspective: 1200 }}
      className="relative mx-auto w-full max-w-md"
    >
      {/* Glow behind card */}
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand-gradient opacity-30 blur-3xl" />

      <div className="glass overflow-hidden rounded-[1.75rem] p-0">
        {/* Header band */}
        <div className="relative overflow-hidden bg-gradient-to-br from-brand-violet/25 via-brand-indigo/15 to-brand-cyan/20 p-5">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 10%, rgba(255,255,255,0.25), transparent 40%)",
            }}
          />
          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/10 backdrop-blur">
                <Ticket className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/70">
                  VIP Seat Token
                </p>
                <p className="text-sm font-semibold text-white">Riverside Athletic FC</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-brand-emerald/40 bg-brand-emerald/15 px-2 py-1 text-[0.7rem] font-medium text-brand-emerald">
              <ShieldCheck className="h-3.5 w-3.5" /> Verified
            </span>
          </div>

          <div className="relative mt-5 flex items-end justify-between">
            <div>
              <p className="font-mono text-4xl font-semibold tracking-tight text-white">
                A · 12
              </p>
              <p className="mt-1 text-xs text-white/70">Section A · Seat 12 · European Fixture</p>
            </div>
            <div className="text-right">
              <p className="text-[0.7rem] uppercase tracking-wider text-white/60">Token</p>
              <p className="font-mono text-sm text-white/90">#TPAM-8F21</p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-4 p-5">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Current owner" value="S. Costa" sub="since 18 Sep" />
            <Stat label="Resale price" value="€228" sub="+27% vs face" tone="cyan" />
            <Stat label="Face value" value="€180" sub="primary" />
            <Stat label="Royalty to organizer" value="8%" sub="€18.24" tone="emerald" />
          </div>

          {/* Ownership history */}
          <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-faint">
                Ownership history
              </p>
              <Sparkles className="h-3.5 w-3.5 text-brand-violet" />
            </div>
            <ol className="relative space-y-3 pl-4">
              <span className="absolute left-[3px] top-1.5 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-white/25 to-transparent" />
              {ownershipTimeline.map((e, i) => (
                <motion.li
                  key={e.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.12 }}
                  className="relative flex items-center justify-between"
                >
                  <span
                    className={cn(
                      "absolute -left-4 top-1.5 h-2 w-2 rounded-full ring-2 ring-bg",
                      kindDot[e.kind],
                    )}
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-ink">{e.label}</span>
                    <span className="text-[0.7rem] text-ink-faint">{e.actor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {e.amount ? (
                      <span className="font-mono text-xs text-ink-muted">{e.amount}</span>
                    ) : null}
                    <span className="text-[0.68rem] text-ink-faint">{e.timestamp}</span>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Footer badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.7rem] text-ink-muted">
              <BadgeCheck className="h-3.5 w-3.5 text-brand-cyan" /> On-chain anchored
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.7rem] text-ink-muted">
              <Wallet className="h-3.5 w-3.5 text-brand-violet" /> Apple &amp; Google Wallet
            </span>
          </div>
        </div>
      </div>

      {/* Floating mini badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute -right-4 -top-4 hidden rounded-2xl border border-white/10 bg-bg-raised/90 p-3 shadow-glow backdrop-blur sm:block"
      >
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-emerald/15">
            <ArrowUpRight className="h-4 w-4 text-brand-emerald" />
          </div>
          <div>
            <p className="text-[0.65rem] text-ink-faint">Royalty routed</p>
            <p className="font-mono text-sm font-semibold text-ink">+€18.24</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Stat({
  label,
  value,
  sub,
  tone = "neutral",
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "neutral" | "cyan" | "emerald";
}) {
  const valueColor =
    tone === "cyan"
      ? "text-brand-cyan"
      : tone === "emerald"
        ? "text-brand-emerald"
        : "text-ink";
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
      <p className="text-[0.68rem] uppercase tracking-wider text-ink-faint">{label}</p>
      <p className={cn("mt-1 font-mono text-lg font-semibold", valueColor)}>{value}</p>
      {sub ? <p className="text-[0.68rem] text-ink-faint">{sub}</p> : null}
    </div>
  );
}
