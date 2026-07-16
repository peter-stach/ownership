"use client";

import { Trophy, Wine, Users, Sparkles, PlaySquare, Landmark, ShieldAlert } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const classes = [
  { icon: Trophy, label: "Premium sports access", status: "Live focus", tone: "emerald" as const },
  { icon: Wine, label: "VIP hospitality", status: "Live focus", tone: "emerald" as const },
  { icon: Users, label: "Private memberships", status: "Near term", tone: "cyan" as const },
  { icon: Sparkles, label: "Digital collectibles", status: "Near term", tone: "cyan" as const },
  { icon: PlaySquare, label: "Token-gated media", status: "Exploratory", tone: "violet" as const },
  {
    icon: Landmark,
    label: "Regulated alternative assets",
    status: "Only when legally ready",
    tone: "amber" as const,
  },
];

const toneMap = {
  emerald: "border-brand-emerald/30 bg-brand-emerald/10 text-brand-emerald",
  cyan: "border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan",
  violet: "border-brand-violet/30 bg-brand-violet/10 text-brand-violet",
  amber: "border-brand-amber/30 bg-brand-amber/10 text-brand-amber",
};

export function FutureExpansion() {
  return (
    <section className="section scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Roadmap"
          title="Built for access today. Extendable to more ownership classes tomorrow."
          description="TPAM starts where the need is sharpest — premium access — and expands deliberately, one ownership class at a time."
        />

        <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {classes.map((c) => (
            <RevealItem key={c.label}>
              <div className="glass glass-hover group flex h-full items-center gap-4 p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/8 bg-white/[0.03] transition-transform duration-500 group-hover:scale-110">
                  <c.icon className="h-6 w-6 text-ink" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{c.label}</p>
                  <span
                    className={cn(
                      "mt-1.5 inline-flex rounded-full border px-2 py-0.5 text-[0.68rem] font-medium",
                      toneMap[c.tone],
                    )}
                  >
                    {c.status}
                  </span>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mx-auto mt-8 max-w-3xl">
          <div className="flex items-start gap-3 rounded-2xl border border-brand-amber/20 bg-brand-amber/[0.06] p-5">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-amber" />
            <p className="text-sm leading-relaxed text-ink-muted">
              <span className="font-medium text-ink">Scope note.</span> Investment products and
              regulated assets are not part of the initial product scope. Any expansion into
              regulated ownership classes will follow the appropriate legal and compliance
              frameworks.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
