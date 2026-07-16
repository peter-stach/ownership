"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { chainFeed, securityBadges } from "@/lib/tpamData";

export function BlockchainSecurity() {
  return (
    <section id="security" className="section scroll-mt-20">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Copy */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Blockchain security"
              title="Powered by blockchain. Secure by design."
              description="Every ticket, transfer and sale on TPAM is cryptographically verified and permanently recorded — nothing can be faked, nothing gets lost."
            />

            <div className="mt-8 flex flex-wrap gap-2">
              {securityBadges.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-ink-muted"
                >
                  <CheckCircle2 className="h-4 w-4 text-brand-emerald" />
                  {b}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/demo" size="lg">
                See how it works
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>

          {/* Live verification feed */}
          <Reveal>
            <div className="glass overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-brand-emerald" />
                  <span className="text-sm font-medium text-ink">Ownership ledger</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-brand-emerald">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-emerald" />
                  Live
                </span>
              </div>

              <div className="divide-y divide-white/6">
                {chainFeed.map((e, i) => (
                  <motion.div
                    key={e.hash + i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 }}
                    className="flex items-center justify-between px-5 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-emerald/12">
                        <ShieldCheck className="h-4 w-4 text-brand-emerald" />
                      </span>
                      <div>
                        <p className="font-mono text-sm text-ink">{e.hash}</p>
                        <p className="text-[0.68rem] text-ink-faint">{e.detail}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[0.62rem] font-medium uppercase tracking-wide text-brand-emerald">
                        {e.status}
                      </p>
                      <p className="text-[0.68rem] text-ink-faint">{e.state}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
