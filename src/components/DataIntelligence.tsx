"use client";

import { motion } from "framer-motion";
import {
  Database,
  Fingerprint,
  Gauge,
  UserRound,
  TrendingUp,
  Radar,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

const lifecycleKnows = [
  "Who bought",
  "Who transferred",
  "Who resold",
  "Who actually attended",
  "What price the market accepted",
  "Which assets were underpriced",
  "Which users behave like scalpers",
  "Which customers are high-value",
];

const analytics = [
  { icon: Fingerprint, label: "Real attendee identity", value: "97.3%", sub: "verified check-ins" },
  { icon: TrendingUp, label: "Secondary willingness-to-pay", value: "+27%", sub: "over face value" },
  { icon: Gauge, label: "No-show probability", value: "4.6%", sub: "premium inventory" },
  { icon: UserRound, label: "VIP guest score", value: "0–100", sub: "per attendee" },
  { icon: Radar, label: "Demand forecast", value: "92%", sub: "model accuracy" },
  { icon: Database, label: "Sponsorship audience insights", value: "12", sub: "cohorts" },
];

export function DataIntelligence() {
  return (
    <section id="data" className="section scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Data intelligence"
          title="The marketplace is only the beginning. The data layer is the moat."
          description="Traditional ticketing only knows who bought first. TPAM knows the full lifecycle — and turns it into decisions."
          icon={Database}
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          {/* Lifecycle list */}
          <Reveal>
            <div className="glass h-full p-7">
              <h3 className="text-lg font-semibold text-ink">TPAM knows the full lifecycle</h3>
              <p className="mt-2 text-sm text-ink-muted">
                Every ownership event is captured and attributable — from issue to entry.
              </p>
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {lifecycleKnows.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 rounded-xl border border-white/6 bg-white/[0.02] px-3.5 py-3"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-brand-violet/15 font-mono text-[0.65rem] font-semibold text-brand-violet">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-ink">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Analytics mockup */}
          <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {analytics.map((a) => (
              <RevealItem key={a.label}>
                <div className="glass glass-hover group h-full p-6">
                  <div className="flex items-center justify-between">
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/8 bg-white/[0.03]">
                      <a.icon className="h-5 w-5 text-brand-cyan" />
                    </div>
                    <span className="font-mono text-xl font-semibold text-ink">{a.value}</span>
                  </div>
                  <p className="mt-4 text-sm font-medium text-ink">{a.label}</p>
                  <p className="text-xs text-ink-faint">{a.sub}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
