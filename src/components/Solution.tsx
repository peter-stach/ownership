"use client";

import { motion } from "framer-motion";
import {
  Boxes,
  ArrowLeftRight,
  Ticket,
  Coins,
  ShieldCheck,
  UserCheck,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

const pillars = [
  { icon: Boxes, label: "Digital ownership engine" },
  { icon: ArrowLeftRight, label: "Transfer & resale infrastructure" },
  { icon: Ticket, label: "Tokenized access layer" },
  { icon: Coins, label: "Royalty engine" },
  { icon: ShieldCheck, label: "Anti-scalping controls" },
  { icon: UserCheck, label: "Verified attendee tracking" },
  { icon: BarChart3, label: "Premium analytics dashboard" },
];

const flow = [
  { label: "Issuer", sub: "Club / venue" },
  { label: "Tokenized Access Asset", sub: "Unique & verifiable" },
  { label: "Primary Buyer", sub: "Pays in €" },
  { label: "Transfer / Resale", sub: "Rules enforced" },
  { label: "Final Attendee", sub: "Token-gated entry" },
  { label: "Organizer Analytics", sub: "Full lifecycle data" },
];

export function Solution() {
  return (
    <section id="platform" className="section scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="The solution"
          title="One ownership layer for every scarce access right"
          description="TPAM turns tickets, seats and reservations into programmable ownership — verifiable, transferable and measurable from issue to entry and beyond."
        />

        {/* Pillars */}
        <RevealGroup className="mt-16 flex flex-wrap justify-center gap-3">
          {pillars.map((p) => (
            <RevealItem key={p.label}>
              <div className="glass glass-hover flex items-center gap-2.5 rounded-full px-4 py-2.5">
                <p.icon className="h-4 w-4 text-brand-violet" />
                <span className="text-sm font-medium text-ink">{p.label}</span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Flow diagram */}
        <Reveal className="mt-16">
          <div className="glass relative overflow-hidden p-6 sm:p-8">
            <div className="pointer-events-none absolute inset-0 bg-brand-radial opacity-60" />
            <div className="relative flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
              {flow.map((step, i) => (
                <div key={step.label} className="flex flex-1 items-center gap-3">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="relative w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center"
                  >
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-2 py-0.5 font-mono text-[0.65rem] font-semibold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-ink">{step.label}</p>
                    <p className="mt-0.5 text-xs text-ink-faint">{step.sub}</p>
                  </motion.div>
                  {i < flow.length - 1 ? (
                    <ChevronRight className="hidden h-5 w-5 shrink-0 text-ink-faint lg:block" />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
