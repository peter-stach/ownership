"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coins, ShieldCheck, Ticket } from "lucide-react";
import { cn } from "@/lib/utils";

const chain = [
  { name: "Riverside FC", role: "Issuer", price: null, royalty: 0 },
  { name: "Peter", role: "Primary", price: 180, royalty: 0 },
  { name: "Marek", role: "Resale", price: 205, royalty: 16.4 },
  { name: "Ján", role: "Resale", price: 216, royalty: 17.28 },
  { name: "Lucia", role: "Current", price: 228, royalty: 18.24 },
];

/**
 * A continuously-running ownership flow: the asset moves along the chain,
 * highlighting each owner and generating royalties on every transfer.
 */
export function LiveOwnershipFlow() {
  const [active, setActive] = useState(1);
  const [royaltyTotal, setRoyaltyTotal] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => {
        const next = prev >= chain.length - 1 ? 1 : prev + 1;
        return next;
      });
    }, 1900);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    // accumulate royalty as the flow progresses (loops)
    setRoyaltyTotal((t) => {
      const add = chain[active]?.royalty ?? 0;
      const base = active === 1 ? 0 : t;
      return base + add;
    });
  }, [active]);

  return (
    <div className="glass relative overflow-hidden p-6 sm:p-8">
      {/* animated background grid + glow */}
      <div className="pointer-events-none absolute inset-0 bg-brand-radial opacity-60" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left copy */}
        <div className="max-w-sm">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-brand-emerald" />
            Live ownership flow
          </span>
          <div className="mt-4 flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-violet/30 via-brand-indigo/20 to-brand-cyan/25">
              <Ticket className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">VIP Seat · A12</p>
              <p className="text-xs text-ink-faint">#TPAM-8F21 · Riverside Athletic FC</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-ink-muted">
            Watch a single seat change hands — every transfer is verified and generates a royalty for
            the club, automatically.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-brand-emerald/25 bg-brand-emerald/10 px-3 py-2">
            <Coins className="h-4 w-4 text-brand-emerald" />
            <span className="text-xs text-ink-muted">Royalties generated</span>
            <span className="font-mono text-sm font-semibold text-brand-emerald">
              €{royaltyTotal.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Flow */}
        <div className="flex flex-1 items-center justify-between gap-1 lg:max-w-xl">
          {chain.map((node, i) => {
            const reached = i <= active;
            const isActive = i === active;
            return (
              <div key={node.name} className="flex flex-1 items-center">
                <div className="relative flex flex-col items-center gap-2">
                  <motion.div
                    animate={{
                      scale: isActive ? 1.12 : 1,
                      borderColor: reached ? "rgba(79,143,212,0.6)" : "rgba(255,255,255,0.1)",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-full border bg-white/[0.03] text-xs font-semibold",
                      reached ? "text-ink" : "text-ink-faint",
                    )}
                  >
                    {node.name.slice(0, 2)}
                    {isActive ? (
                      <motion.span
                        layoutId="flow-halo"
                        className="absolute inset-0 rounded-full ring-2 ring-brand-violet/50"
                      />
                    ) : null}
                  </motion.div>
                  <div className="text-center">
                    <p className={cn("text-[0.7rem] font-medium", reached ? "text-ink" : "text-ink-faint")}>
                      {node.name}
                    </p>
                    <p className="text-[0.6rem] text-ink-faint">{node.role}</p>
                  </div>

                  {/* royalty pop */}
                  <AnimatePresence>
                    {isActive && node.royalty > 0 ? (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.8 }}
                        animate={{ opacity: 1, y: -2, scale: 1 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute -top-7 whitespace-nowrap rounded-full border border-brand-emerald/30 bg-brand-emerald/15 px-2 py-0.5 text-[0.62rem] font-medium text-brand-emerald"
                      >
                        +€{node.royalty.toFixed(2)}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                {/* connector */}
                {i < chain.length - 1 ? (
                  <div className="relative mx-1 h-px flex-1 bg-white/10">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-brand-violet"
                      initial={false}
                      animate={{ width: i < active ? "100%" : "0%" }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/8 pt-4 text-xs text-ink-faint">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-brand-emerald" /> Verified at every step
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Coins className="h-3.5 w-3.5 text-brand-cyan" /> 8% programmable royalty
        </span>
        <span className="font-mono">Peter → Marek → Ján → Lucia</span>
      </div>
    </div>
  );
}
