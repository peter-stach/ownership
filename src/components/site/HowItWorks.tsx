"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/lib/tpamData";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section scroll-mt-20">
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title="From browsing to ownership in four steps"
          description="Every ticket is issued as a secure digital token — here's exactly what happens when you buy."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.n} className="flex items-start gap-4 lg:flex-col lg:gap-0">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass glass-hover relative h-full w-full p-6"
              >
                <span className="absolute right-5 top-5 font-mono text-3xl font-semibold text-white/[0.06]">
                  {s.n}
                </span>
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/8 bg-white/[0.03]">
                  <s.icon className="h-6 w-6 text-brand-cyan" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>

                {i < steps.length - 1 ? (
                  <ChevronRight className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 text-ink-faint lg:block" />
                ) : null}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
