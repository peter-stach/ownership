"use client";

import { Check, Minus, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { comparisonRows } from "@/lib/mockData";
import { cn } from "@/lib/utils";

function Cell({ value, highlight }: { value: boolean | "partial"; highlight?: boolean }) {
  if (value === true) {
    return (
      <span
        className={cn(
          "mx-auto grid h-7 w-7 place-items-center rounded-full",
          highlight ? "bg-brand-emerald/20 text-brand-emerald" : "bg-white/[0.05] text-ink",
        )}
      >
        <Check className="h-4 w-4" />
      </span>
    );
  }
  if (value === "partial") {
    return (
      <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-brand-amber/15 text-brand-amber">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  return (
    <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-white/[0.03] text-ink-faint">
      <X className="h-4 w-4" />
    </span>
  );
}

export function ComparisonTable() {
  return (
    <section className="section scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Comparison"
          title="Where TPAM sits against the status quo"
          description="Primary ticketing and secondary marketplaces each solve one slice. TPAM unifies ownership, control, revenue and intelligence in one layer."
        />

        <Reveal className="mt-14">
          <div className="glass overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/8">
                    <th className="p-5 text-sm font-medium text-ink-muted">Capability</th>
                    <th className="p-5 text-center text-sm font-medium text-ink-muted">
                      Traditional Ticketing
                    </th>
                    <th className="p-5 text-center text-sm font-medium text-ink-muted">
                      Secondary Marketplaces
                    </th>
                    <th className="relative p-5 text-center">
                      <span className="absolute inset-x-2 inset-y-0 -z-0 rounded-t-2xl bg-brand-gradient opacity-[0.12]" />
                      <span className="relative inline-flex items-center gap-2 text-sm font-semibold text-ink">
                        <span className="h-2 w-2 rounded-full bg-brand-violet shadow-glow-violet" />
                        TPAM
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={cn(
                        "border-b border-white/6 transition-colors hover:bg-white/[0.015]",
                        i === comparisonRows.length - 1 && "border-b-0",
                      )}
                    >
                      <td className="p-5 text-sm text-ink">{row.feature}</td>
                      <td className="p-5">
                        <Cell value={row.traditional} />
                      </td>
                      <td className="p-5">
                        <Cell value={row.secondary} />
                      </td>
                      <td className="relative p-5">
                        <span className="absolute inset-x-2 inset-y-0 -z-0 bg-brand-gradient opacity-[0.06]" />
                        <span className="relative block">
                          <Cell value={row.tpam} highlight />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-ink-faint">
            <span className="inline-flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-emerald/20 text-brand-emerald">
                <Check className="h-3 w-3" />
              </span>
              Supported
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-amber/15 text-brand-amber">
                <Minus className="h-3 w-3" />
              </span>
              Partial
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/[0.03] text-ink-faint">
                <X className="h-3 w-3" />
              </span>
              Not available
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
