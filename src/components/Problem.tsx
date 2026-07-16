"use client";

import {
  TrendingDown,
  ShieldAlert,
  EyeOff,
  Armchair,
  Coins,
  Split,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const problems = [
  {
    icon: TrendingDown,
    title: "Lost resale revenue",
    body: "Once the primary ticket is sold, all secondary value flows to third parties. Organizers capture none of it.",
    tone: "text-brand-amber",
  },
  {
    icon: ShieldAlert,
    title: "Fake ticket risk",
    body: "Shareable PDFs and screenshots are trivially duplicated, creating fraud, chargebacks and disappointed fans at the gate.",
    tone: "text-red-400",
  },
  {
    icon: EyeOff,
    title: "No attendee visibility",
    body: "Clubs rarely know who actually walks through the turnstile — only who bought first, months earlier.",
    tone: "text-brand-cyan",
  },
  {
    icon: Armchair,
    title: "Dead VIP inventory",
    body: "Premium seats and season tickets sit unused, with no controlled way to reactivate and monetize them.",
    tone: "text-brand-violet",
  },
  {
    icon: Coins,
    title: "No royalty engine",
    body: "There is no mechanism to earn on the resales that already happen daily on grey and secondary markets.",
    tone: "text-brand-emerald",
  },
  {
    icon: Split,
    title: "Fragmented secondary market",
    body: "Value, data and trust scatter across resale sites the moment an asset leaves the official ecosystem.",
    tone: "text-brand-indigo",
  },
];

export function Problem() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="The problem"
          title="The value leaves the moment the ticket does"
          description="Traditional ticketing ends at the primary sale. Everything that happens after — the resales, the fraud, the data, the attendee — becomes someone else's business."
        />

        <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p) => (
            <RevealItem key={p.title}>
              <ProblemCard {...p} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

function ProblemCard({
  icon: Icon,
  title,
  body,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  tone: string;
}) {
  return (
    <div className="glass glass-hover group h-full p-6">
      <div
        className={cn(
          "grid h-11 w-11 place-items-center rounded-xl border border-white/8 bg-white/[0.03] transition-transform duration-500 group-hover:scale-110",
        )}
      >
        <Icon className={cn("h-5 w-5", tone)} />
      </div>
      <h3 className="mt-5 text-base font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{body}</p>
    </div>
  );
}
