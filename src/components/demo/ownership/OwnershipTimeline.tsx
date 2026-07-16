"use client";

import { motion } from "framer-motion";
import { ArrowDown, Coins, ShieldCheck, Ticket } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { type Asset } from "@/lib/demoData";
import { formatEUR, cn } from "@/lib/utils";

const kindStyle: Record<string, { label: string; tone: string; ring: string }> = {
  issue: { label: "Issued", tone: "text-brand-violet", ring: "bg-brand-violet" },
  primary: { label: "Primary sale", tone: "text-brand-cyan", ring: "bg-brand-cyan" },
  transfer: { label: "Transfer", tone: "text-brand-indigo", ring: "bg-brand-indigo" },
  resale: { label: "Resale", tone: "text-brand-emerald", ring: "bg-brand-emerald" },
};

export function OwnershipTimeline({ asset }: { asset: Asset }) {
  return (
    <div className="glass p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className={cn("grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br", asset.gradient)}>
          <Ticket className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{asset.name}</p>
          <p className="text-xs text-ink-faint">{asset.seat} · #{asset.ref}</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-brand-emerald/30 bg-brand-emerald/10 px-2.5 py-1 text-[0.7rem] font-medium text-brand-emerald">
          <ShieldCheck className="h-3.5 w-3.5" /> Verified chain
        </span>
      </div>

      <div className="relative">
        {asset.history.map((step, i) => {
          const style = kindStyle[step.kind];
          const isLast = i === asset.history.length - 1;
          return (
            <motion.div
              key={step.hash}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex gap-4 pb-2"
            >
              {/* Node + connector */}
              <div className="flex flex-col items-center">
                <div className="relative">
                  <Avatar name={step.owner} size="md" />
                  <span
                    className={cn(
                      "absolute -bottom-1 -right-1 h-3 w-3 rounded-full ring-2 ring-bg",
                      style.ring,
                    )}
                  />
                </div>
                {!isLast ? (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + 0.15, duration: 0.4 }}
                    style={{ originY: 0 }}
                    className="my-1 w-px flex-1 bg-gradient-to-b from-white/25 to-white/5"
                  />
                ) : null}
              </div>

              {/* Card */}
              <div className={cn("flex-1 rounded-2xl border border-white/8 bg-white/[0.02] p-4", isLast && "border-brand-emerald/25 bg-brand-emerald/[0.04]")}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-ink">{step.owner}</p>
                    <p className="text-[0.7rem] text-ink-faint">{step.role}</p>
                  </div>
                  <span className={cn("rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[0.68rem] font-medium", style.tone)}>
                    {style.label}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs">
                  <span className="text-ink-faint">{step.date}</span>
                  {step.price !== null ? (
                    <span className="font-mono text-ink-muted">{formatEUR(step.price)}</span>
                  ) : null}
                  {step.royalty > 0 ? (
                    <span className="inline-flex items-center gap-1 text-brand-emerald">
                      <Coins className="h-3 w-3" />
                      +{formatEUR(step.royalty, { maximumFractionDigits: 2 })} royalty
                    </span>
                  ) : null}
                  <span className="ml-auto font-mono text-[0.62rem] text-ink-faint">{step.hash}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-center gap-2 text-[0.7rem] text-ink-faint">
        <ArrowDown className="h-3.5 w-3.5" />
        Newest owner — verified for entry
      </div>
    </div>
  );
}
