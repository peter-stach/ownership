"use client";

import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/Reveal";
import { Avatar } from "@/components/ui/avatar";
import { testimonials, partners } from "@/lib/tpamData";

export function Testimonials() {
  return (
    <section className="section scroll-mt-20">
      <div className="container">
        <SectionHeading
          eyebrow="Loved by buyers & sellers"
          title="Don't take our word for it"
          description="Thousands of fans buy, sell and trade with confidence every week."
        />

        <RevealGroup className="mt-14 grid gap-4 lg:grid-cols-3">
          {testimonials.map((t) => (
            <RevealItem key={t.name}>
              <figure className="glass glass-hover flex h-full flex-col p-6">
                <Quote className="h-6 w-6 text-brand-violet/60" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">
                  “{t.quote}”
                </blockquote>
                <div className="mt-3 flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-brand-amber text-brand-amber" />
                  ))}
                </div>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-white/8 pt-4">
                  <Avatar name={t.name} size="md" />
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-ink-faint">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Partners */}
        <Reveal className="mt-14">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-ink-faint">
            Trusted by the best
          </p>
          <div className="mask-fade-edges mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {partners.map((p) => (
              <span
                key={p}
                className="text-lg font-semibold tracking-tight text-ink-faint/70 transition-colors hover:text-ink-muted"
              >
                {p}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
