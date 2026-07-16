"use client";

import { motion } from "framer-motion";
import { ArrowRight, Ticket } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCTA() {
  return (
    <section className="section scroll-mt-20">
      <div className="container">
        <Reveal>
          <div className="glass relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0 bg-brand-radial opacity-80" />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-brand-violet/20 blur-[120px]"
              animate={{ opacity: [0.4, 0.75, 0.4] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow mx-auto">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-emerald" />
                Real assets · Real access · Real value
              </span>
              <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-gradient sm:text-4xl lg:text-5xl">
                Your next great night out, guaranteed real.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-ink-muted sm:text-lg">
                Join thousands of fans buying and selling verified tickets — no fakes, no reseller
                games, no stress at the gate.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/demo" size="lg">
                  <Ticket className="h-4 w-4" />
                  Get started
                </Button>
                <Button href="#marketplace" variant="secondary" size="lg">
                  Browse the marketplace
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
