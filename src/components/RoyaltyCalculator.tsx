"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Info } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { formatEUR } from "@/lib/utils";

const PLATFORM_FEE_PCT = 2.5;

function clampNumber(v: number, min: number, max: number) {
  if (Number.isNaN(v)) return min;
  return Math.min(Math.max(v, min), max);
}

export function RoyaltyCalculator() {
  const [primary, setPrimary] = useState(180);
  const [resale, setResale] = useState(228);
  const [royaltyPct, setRoyaltyPct] = useState(8);

  const { organizerRoyalty, platformFee, sellerPayout, buyerTotal, uplift } = useMemo(() => {
    const safeResale = Math.max(resale, 0);
    const organizerRoyalty = (safeResale * royaltyPct) / 100;
    const platformFee = (safeResale * PLATFORM_FEE_PCT) / 100;
    const sellerPayout = Math.max(safeResale - organizerRoyalty - platformFee, 0);
    const buyerTotal = safeResale;
    const uplift = primary > 0 ? ((safeResale - primary) / primary) * 100 : 0;
    return { organizerRoyalty, platformFee, sellerPayout, buyerTotal, uplift };
  }, [primary, resale, royaltyPct]);

  // Split-bar segment widths (share of resale price)
  const total = Math.max(buyerTotal, 1);
  const segments = [
    { label: "Seller payout", value: sellerPayout, color: "bg-brand-cyan" },
    { label: "Organizer royalty", value: organizerRoyalty, color: "bg-brand-emerald" },
    { label: "Platform fee", value: platformFee, color: "bg-brand-violet" },
  ];

  return (
    <section className="section scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Royalty calculator"
          title="Model the economics of a controlled resale"
          description="Adjust the numbers to see exactly how a secondary sale is split between the seller, the organizer and the platform — enforced automatically at transfer."
          icon={Calculator}
        />

        <Reveal className="mx-auto mt-14 max-w-4xl">
          <div className="glass grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
            {/* Inputs */}
            <div className="space-y-6">
              <NumberField
                label="Primary price"
                value={primary}
                onChange={(v) => setPrimary(clampNumber(v, 0, 100000))}
                hint="Original face value"
              />
              <NumberField
                label="Resale price"
                value={resale}
                onChange={(v) => setResale(clampNumber(v, 0, 100000))}
                hint="Secondary market price"
              />

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-ink">Organizer royalty</label>
                  <span className="font-mono text-sm text-brand-emerald">{royaltyPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={25}
                  step={0.5}
                  value={royaltyPct}
                  onChange={(e) => setRoyaltyPct(Number(e.target.value))}
                  className="mt-3 w-full accent-brand-emerald"
                  aria-label="Organizer royalty percentage"
                />
                <div className="mt-1 flex justify-between text-[0.68rem] text-ink-faint">
                  <span>0%</span>
                  <span>25%</span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-white/8 bg-white/[0.02] p-3 text-xs text-ink-muted">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />
                Platform fee is fixed at {PLATFORM_FEE_PCT}% of the resale price. All figures are
                illustrative.
              </div>
            </div>

            {/* Outputs */}
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <ResultTile label="Seller payout" value={formatEUR(sellerPayout, { maximumFractionDigits: 2 })} tone="cyan" />
                <ResultTile
                  label="Organizer royalty"
                  value={formatEUR(organizerRoyalty, { maximumFractionDigits: 2 })}
                  tone="emerald"
                />
                <ResultTile
                  label="Platform fee"
                  value={formatEUR(platformFee, { maximumFractionDigits: 2 })}
                  tone="violet"
                />
                <ResultTile label="Buyer total" value={formatEUR(buyerTotal, { maximumFractionDigits: 2 })} tone="neutral" />
              </div>

              {/* Split bar */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs text-ink-faint">
                  <span>Resale split</span>
                  <span className="font-mono">
                    {uplift >= 0 ? "+" : ""}
                    {uplift.toFixed(0)}% vs face value
                  </span>
                </div>
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/[0.04]">
                  {segments.map((s) => (
                    <motion.div
                      key={s.label}
                      className={s.color}
                      initial={false}
                      animate={{ width: `${(s.value / total) * 100}%` }}
                      transition={{ type: "spring", stiffness: 200, damping: 30 }}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-muted">
                  {segments.map((s) => (
                    <span key={s.label} className="inline-flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${s.color}`} />
                      {s.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function NumberField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  hint?: string;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-ink">{label}</label>
      <div className="mt-2 flex items-center rounded-xl border border-white/10 bg-white/[0.03] px-3 focus-within:border-brand-violet/50">
        <span className="text-ink-faint">€</span>
        <input
          type="number"
          inputMode="decimal"
          value={value}
          min={0}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full bg-transparent px-2 py-2.5 font-mono text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
      </div>
      {hint ? <p className="mt-1 text-[0.68rem] text-ink-faint">{hint}</p> : null}
    </div>
  );
}

function ResultTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "cyan" | "emerald" | "violet" | "neutral";
}) {
  const toneClass =
    tone === "cyan"
      ? "text-brand-cyan"
      : tone === "emerald"
        ? "text-brand-emerald"
        : tone === "violet"
          ? "text-brand-violet"
          : "text-ink";
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
      <p className="text-[0.68rem] uppercase tracking-wide text-ink-faint">{label}</p>
      <p className={`mt-1.5 font-mono text-xl font-semibold ${toneClass}`}>{value}</p>
    </div>
  );
}
