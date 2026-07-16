"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/Reveal";
import { StatsBar } from "@/components/site/StatsBar";
import { whyDifferent } from "@/lib/tpamData";

export function WhyDifferent() {
  return (
    <section className="section scroll-mt-20">
      <div className="container">
        <SectionHeading
          eyebrow="Why TPAM"
          title="What actually makes us different"
          description="No listing goes live on the marketplace without passing through this first."
        />

        <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyDifferent.map((f) => (
            <RevealItem key={f.n}>
              <div className="glass glass-hover group h-full p-6">
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/8 bg-white/[0.03] transition-transform duration-500 group-hover:scale-110">
                    <f.icon className="h-5 w-5 text-brand-violet" />
                  </div>
                  <span className="font-mono text-sm text-ink-faint">{f.n}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-6">
          <StatsBar />
        </Reveal>
      </div>
    </section>
  );
}
