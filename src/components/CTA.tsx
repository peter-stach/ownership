"use client";

import { ArrowRight, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  return (
    <section id="cta" className="section scroll-mt-24">
      <div className="container">
        <Reveal>
          <div className="glass relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20">
            {/* Glow backdrop */}
            <div className="pointer-events-none absolute inset-0 bg-brand-radial opacity-80" />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-brand-violet/25 blur-[120px]"
              animate={{ opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow mx-auto">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-violet shadow-glow-violet" />
                Ownership Infrastructure for Premium Access
              </span>
              <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-gradient sm:text-4xl lg:text-5xl">
                Turn access into programmable ownership.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-ink-muted sm:text-lg">
                TPAM gives organizers control, fans safety, and partners a new data layer for scarce
                premium access.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="#cta" size="lg">
                  Request Demo
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
                <Button href="/demo" variant="secondary" size="lg">
                  <Eye className="h-4 w-4" />
                  See Platform Preview
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
