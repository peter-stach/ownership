"use client";

import { Trophy, Music, Wine, Building2, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type UseCase = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  example?: string;
  accent: string;
  benefits: string[];
};

const useCases: UseCase[] = [
  {
    icon: Trophy,
    title: "Sports Clubs",
    example:
      "VIP season seats, derby matches, European competition tickets, premium hospitality packages.",
    accent: "text-brand-violet",
    benefits: [
      "Control secondary market",
      "Earn resale royalties",
      "Know the final attendee",
      "Activate unused season tickets",
      "Reward loyal fans",
    ],
  },
  {
    icon: Music,
    title: "Concerts & Festivals",
    accent: "text-brand-cyan",
    benefits: [
      "Prevent fake tickets",
      "Limit scalping",
      "Enable safe transfers",
      "Capture secondary market value",
      "Build collector memories after events",
    ],
  },
  {
    icon: Wine,
    title: "Premium Hospitality",
    accent: "text-brand-amber",
    benefits: [
      "Tokenized reservations",
      "No-show risk scoring",
      "VIP guest identification",
      "Controlled access to scarce tables",
      "Demand intelligence",
    ],
  },
  {
    icon: Building2,
    title: "Corporate Access & Memberships",
    accent: "text-brand-emerald",
    benefits: [
      "Transferable memberships",
      "Verified access rights",
      "Usage analytics",
      "Perk distribution",
      "Exclusive community access",
    ],
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="section scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Use cases"
          title="Built for the markets where access is scarce"
          description="Wherever a limited number of people can enter, sit, stay or belong, TPAM makes that right ownable, transferable and measurable."
        />

        <RevealGroup className="mt-16 grid gap-4 md:grid-cols-2">
          {useCases.map((uc) => (
            <RevealItem key={uc.title}>
              <UseCaseCard useCase={uc} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

function UseCaseCard({ useCase }: { useCase: UseCase }) {
  const { icon: Icon } = useCase;
  return (
    <div className="glass glass-hover group h-full p-7">
      <div className="flex items-center gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/8 bg-white/[0.03] transition-transform duration-500 group-hover:scale-110">
          <Icon className={cn("h-6 w-6", useCase.accent)} />
        </div>
        <h3 className="text-lg font-semibold text-ink">{useCase.title}</h3>
      </div>

      {useCase.example ? (
        <p className="mt-4 rounded-xl border border-white/6 bg-white/[0.02] px-4 py-3 text-sm italic leading-relaxed text-ink-muted">
          “{useCase.example}”
        </p>
      ) : null}

      <ul className="mt-5 space-y-2.5">
        {useCase.benefits.map((b) => (
          <li key={b} className="flex items-center gap-3 text-sm text-ink-muted">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
              <Check className={cn("h-3 w-3", useCase.accent)} />
            </span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
