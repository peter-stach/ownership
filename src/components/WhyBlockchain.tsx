"use client";

import { motion } from "framer-motion";
import {
  ScrollText,
  Gem,
  Code2,
  Coins,
  Network,
  Lock,
  CreditCard,
  EyeOff,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

const reasons = [
  { icon: ScrollText, title: "Neutral audit trail", body: "A shared record no single party can quietly rewrite." },
  { icon: Gem, title: "Verifiable scarcity", body: "Provable, tamper-resistant limits on supply." },
  { icon: Code2, title: "Programmable resale rules", body: "Caps, windows and allow-lists enforced automatically." },
  { icon: Coins, title: "Transparent royalty enforcement", body: "Organizer revenue routed and provable on every resale." },
  { icon: Network, title: "Future interoperability", body: "Assets that can move across partners and platforms." },
  { icon: Lock, title: "Tamper-resistant history", body: "An ownership record that survives outside any one vendor." },
];

export function WhyBlockchain() {
  return (
    <section id="blockchain" className="section scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Why blockchain"
          title="Blockchain where it matters. Invisible where it should be."
          description="TPAM can start with a normal UX — email login and card payments — while ownership events are anchored on-chain to make trust portable and verifiable."
        />

        {/* UX vs infra contrast */}
        <Reveal className="mx-auto mt-14 max-w-3xl">
          <div className="glass grid gap-0 overflow-hidden p-0 sm:grid-cols-2">
            <div className="border-b border-white/8 p-6 sm:border-b-0 sm:border-r">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-cyan/25 bg-brand-cyan/10 px-3 py-1 text-xs font-medium text-brand-cyan">
                <CreditCard className="h-3.5 w-3.5" /> What users see
              </div>
              <p className="text-lg font-semibold text-ink">Users pay in euros.</p>
              <p className="mt-2 text-sm text-ink-muted">
                Familiar checkout, wallet passes and notifications. No wallets, keys or tokens to
                manage. Nothing about the experience says “crypto.”
              </p>
            </div>
            <div className="p-6">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-violet/25 bg-brand-violet/10 px-3 py-1 text-xs font-medium text-brand-violet">
                <EyeOff className="h-3.5 w-3.5" /> What runs underneath
              </div>
              <p className="text-lg font-semibold text-ink">
                TPAM handles the ownership infrastructure in the background.
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                Ownership events are anchored on-chain so scarcity, resale rules and royalties stay
                verifiable — even beyond the platform.
              </p>
            </div>
          </div>
        </Reveal>

        <RevealGroup className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <RevealItem key={r.title}>
              <div className="glass glass-hover group h-full p-6">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/8 bg-white/[0.03] transition-transform duration-500 group-hover:scale-110">
                  <r.icon className="h-5 w-5 text-brand-violet" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{r.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink-faint"
        >
          The result: the trust properties of a public ledger, delivered through a premium product
          experience that fans and organizers already understand.
        </motion.p>
      </div>
    </section>
  );
}
