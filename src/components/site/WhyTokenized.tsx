"use client";

import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { security } from "@/lib/tpamData";

export function WhyTokenized() {
  return (
    <section className="section scroll-mt-20">
      <div className="container">
        <SectionHeading
          eyebrow="Why tokenized tickets"
          title="A fundamentally safer way to own a ticket"
          description="Instead of a barcode anyone can screenshot and sell twice, every ticket is a unique token on the blockchain. That one change makes fraud, duplicates and scalping almost impossible."
        />

        <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {security.map((f) => (
            <RevealItem key={f.n}>
              <div className="glass glass-hover group h-full p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/8 bg-white/[0.03] transition-transform duration-500 group-hover:scale-110">
                  <f.icon className="h-5 w-5 text-brand-emerald" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center">
          <Button href="/demo" variant="secondary" size="lg">
            See it on the marketplace
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
