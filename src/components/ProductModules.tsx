"use client";

import {
  Fingerprint,
  Store,
  Coins,
  Wallet,
  LineChart,
  Check,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Module = {
  n: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  tagline: string;
  features: string[];
  accent: string;
  span?: boolean;
};

const modules: Module[] = [
  {
    n: "01",
    icon: Fingerprint,
    title: "Ownership Engine",
    tagline: "Issue and govern digital access assets with a single source of truth.",
    accent: "text-brand-violet",
    span: true,
    features: [
      "Issue digital access assets",
      "Track current owner",
      "Track full ownership history",
      "Transfer securely",
      "Verify authenticity",
      "Prevent duplicate claims",
    ],
  },
  {
    n: "02",
    icon: Store,
    title: "Controlled Resale Marketplace",
    tagline: "A safe secondary market that protects real fans and organizer economics.",
    accent: "text-brand-cyan",
    features: [
      "Set resale rules",
      "Add max price caps",
      "Add organizer royalties",
      "Enable safe P2P transfers",
      "Protect real fans",
      "Eliminate PDF scams",
    ],
  },
  {
    n: "03",
    icon: Coins,
    title: "Royalty Engine",
    tagline: "Turn every resale into transparent, recurring organizer revenue.",
    accent: "text-brand-emerald",
    features: [
      "Organizer earns on every resale",
      "Configurable fee percentage",
      "Automatic revenue sharing",
      "Transparent audit trail",
    ],
  },
  {
    n: "04",
    icon: Wallet,
    title: "Smart Access & Wallet Layer",
    tagline: "Frictionless entry and engagement in the wallet fans already use.",
    accent: "text-brand-amber",
    features: [
      "Apple Wallet / Google Wallet support",
      "QR / NFC-ready verification",
      "Token-gated check-in",
      "Native notifications",
      "Silent raffle mechanics",
      "Geolocation-based engagement",
    ],
  },
  {
    n: "05",
    icon: LineChart,
    title: "Deep Data Intelligence",
    tagline: "Understand demand, attendees and secondary markets end to end.",
    accent: "text-brand-indigo",
    span: true,
    features: [
      "Track real attendees",
      "Identify high-value guests",
      "Analyze secondary pricing",
      "Detect scalping patterns",
      "Optimize future primary pricing",
      "Sell better sponsorship packages",
    ],
  },
];

export function ProductModules() {
  return (
    <section className="section scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Platform modules"
          title="Everything the ownership lifecycle needs"
          description="Five composable modules that work together — or plug into the systems you already run."
        />

        <RevealGroup className="mt-16 grid gap-4 lg:grid-cols-6">
          {modules.map((m) => (
            <RevealItem
              key={m.n}
              className={cn("lg:col-span-3", m.span && "lg:col-span-3")}
            >
              <ProductModule module={m} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

function ProductModule({ module }: { module: Module }) {
  const { icon: Icon } = module;
  return (
    <div className="glass glass-hover group relative h-full overflow-hidden p-7">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/[0.03] blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      <div className="flex items-center justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/8 bg-white/[0.03]">
          <Icon className={cn("h-6 w-6", module.accent)} />
        </div>
        <span className="font-mono text-sm text-ink-faint">{module.n}</span>
      </div>

      <h3 className="mt-6 text-xl font-semibold text-ink">{module.title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">{module.tagline}</p>

      <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {module.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-ink-muted">
            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
              <Check className={cn("h-2.5 w-2.5", module.accent)} />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
