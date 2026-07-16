"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AccessTokenCard } from "@/components/AccessTokenCard";

const trustLogos = [
  "Riverside Athletic",
  "Meridian Arena",
  "Northgate Hospitality",
  "Aurora Festivals",
  "Vertex Sports Group",
];

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-36 sm:pt-40 lg:pb-24 lg:pt-44">
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left copy */}
          <div className="flex flex-col items-start">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="eyebrow"
            >
              <Sparkles className="h-3.5 w-3.5 text-brand-violet" />
              Ownership-as-a-Service · Premium Access
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.05 }}
              className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-gradient sm:text-5xl lg:text-6xl"
            >
              Ownership Infrastructure for{" "}
              <span className="text-gradient-brand">Premium Access</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.12 }}
              className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-muted"
            >
              TPAM helps clubs, venues and event organizers issue, verify, transfer and monetize
              scarce access rights — with built-in resale control, royalty logic and deep market
              intelligence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.19 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button href="/demo" size="lg">
                View Interactive Demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href="#platform" variant="secondary" size="lg">
                <PlayCircle className="h-4 w-4" />
                Explore Platform
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex items-center gap-2 text-sm text-ink-faint"
            >
              <ShieldCheck className="h-4 w-4 text-brand-emerald" />
              Users pay in euros. Blockchain stays invisible in the background.
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 w-full"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-ink-faint">
                Built for premium access operators
              </p>
              <div className="mask-fade-edges mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {trustLogos.map((name) => (
                  <span
                    key={name}
                    className="text-sm font-medium text-ink-faint/80 transition-colors hover:text-ink-muted"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right visual */}
          <div className="relative">
            <AccessTokenCard />
          </div>
        </div>
      </div>
    </section>
  );
}
