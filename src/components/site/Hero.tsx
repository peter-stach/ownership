"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Zap, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EventCard } from "@/components/site/EventCard";
import { events, heroTrust } from "@/lib/tpamData";

const easeOut = [0.22, 1, 0.36, 1] as const;

const trustIcons = [ShieldCheck, Zap, BadgeCheck];

export function Hero() {
  const router = useRouter();
  const featured = events[0];

  return (
    <section id="top" className="relative overflow-hidden pt-16 sm:pt-20 lg:pt-24">
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left */}
          <div className="flex flex-col items-start">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="eyebrow"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-emerald shadow-[0_0_12px_2px_rgba(52,196,138,0.5)]" />
              Verified tickets · Real events
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.05 }}
              className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-gradient sm:text-5xl lg:text-6xl"
            >
              Own the moments{" "}
              <span className="text-gradient-brand">that matter.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.12 }}
              className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-muted"
            >
              Buy and sell tickets to the world's biggest events. Every ticket is issued as a
              verifiable token — impossible to fake, instant to transfer, and truly yours.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.19 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button href="/demo" size="lg">
                Get started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href="#marketplace" variant="secondary" size="lg">
                Explore marketplace
              </Button>
            </motion.div>

            {/* Trust chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted"
            >
              {heroTrust.map((t, i) => {
                const Icon = trustIcons[i] ?? ShieldCheck;
                return (
                  <span key={t} className="inline-flex items-center gap-2">
                    <Icon className="h-4 w-4 text-brand-emerald" />
                    {t}
                  </span>
                );
              })}
            </motion.div>

            {/* Rating */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 flex items-center gap-3"
            >
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-amber text-brand-amber" />
                ))}
              </div>
              <span className="text-sm text-ink-muted">
                <span className="font-semibold text-ink">4.9/5</span> from 2,300+ verified buyers
              </span>
            </motion.div>
          </div>

          {/* Right visual */}
          <div className="relative mx-auto w-full max-w-md">
            {/* glow */}
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-brand-gradient opacity-20 blur-3xl" />

            {/* featured card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.25 }}
              className="relative"
            >
              <EventCard
                event={featured}
                cta="View event"
                onAction={() => router.push("/demo")}
              />
            </motion.div>

            {/* floating verified badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="absolute -right-3 -top-4 hidden rounded-2xl border border-white/10 bg-bg-raised/90 p-3 shadow-glow backdrop-blur sm:block"
            >
              <div className="flex items-center gap-2">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-emerald/15">
                  <ShieldCheck className="h-4 w-4 text-brand-emerald" />
                </div>
                <div>
                  <p className="text-[0.65rem] text-ink-faint">Ownership</p>
                  <p className="font-mono text-xs font-semibold text-ink">Verified on-chain</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
