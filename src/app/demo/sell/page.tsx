"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Tag, Store, Check, MousePointerClick, DollarSign, Wallet } from "lucide-react";
import { PageHeader } from "@/components/demo/PageHeader";
import { useTickets, type OwnedTicket } from "@/components/demo/store";
import { formatUSD, cn } from "@/lib/utils";

const howToSell = [
  { icon: MousePointerClick, title: "Pick a ticket", body: "Choose any ticket you own." },
  { icon: DollarSign, title: "Set your price", body: "List at a fair, transparent price." },
  { icon: Wallet, title: "Get paid fast", body: "Funds land as soon as it sells." },
];

export default function SellPage() {
  const { tickets, list } = useTickets();
  const sellable = tickets.filter((t) => t.status === "owned");
  const listed = tickets.filter((t) => t.status === "listed");

  const [selectedId, setSelectedId] = useState<string>("");
  const [price, setPrice] = useState(0);

  useEffect(() => {
    if (!selectedId && sellable[0]) {
      setSelectedId(sellable[0].id);
      setPrice(Math.round(sellable[0].price * 1.2));
    }
  }, [sellable, selectedId]);

  const selected = sellable.find((t) => t.id === selectedId);
  const royalty = Math.round(price * 0.08);
  const fee = Math.round(price * 0.025);
  const payout = Math.max(price - royalty - fee, 0);

  function chooseTicket(t: OwnedTicket) {
    setSelectedId(t.id);
    setPrice(Math.round(t.price * 1.2));
  }

  function submit() {
    if (!selected) return;
    list(selected.id, price);
    setSelectedId("");
  }

  return (
    <div>
      <PageHeader
        title="Sell a Ticket"
        description="Can't make it? Relist your ticket in seconds — no reseller middlemen, no waiting on approvals."
      />

      {/* How it works */}
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {howToSell.map((s, i) => (
          <div key={s.title} className="glass flex items-center gap-3 p-4">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/8 bg-white/[0.03]">
              <s.icon className="h-5 w-5 text-brand-cyan" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">
                <span className="mr-1.5 font-mono text-ink-faint">{i + 1}.</span>
                {s.title}
              </p>
              <p className="text-xs text-ink-faint">{s.body}</p>
            </div>
          </div>
        ))}
      </div>

      {sellable.length === 0 && listed.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 lg:grid-cols-5">
          {/* Ticket picker + form */}
          <div className="glass p-6 lg:col-span-3">
            <h3 className="text-sm font-semibold text-ink">Choose a ticket to sell</h3>

            {sellable.length === 0 ? (
              <p className="mt-4 rounded-xl border border-white/8 bg-white/[0.02] p-4 text-sm text-ink-muted">
                All your tickets are already listed. Manage them in{" "}
                <Link href="/demo/tickets" className="text-brand-violet hover:underline">My Tickets</Link>.
              </p>
            ) : (
              <>
                <div className="mt-4 space-y-2">
                  {sellable.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => chooseTicket(t)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors",
                        selectedId === t.id
                          ? "border-brand-violet/40 bg-brand-violet/[0.06]"
                          : "border-white/8 bg-white/[0.02] hover:bg-white/[0.04]",
                      )}
                    >
                      <div className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br", t.gradient)}>
                        <Tag className="h-4 w-4 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-ink">{t.title}</p>
                        <p className="truncate text-xs text-ink-faint">{t.seat}</p>
                      </div>
                      <span className="font-mono text-xs text-ink-faint">Paid {formatUSD(t.price)}</span>
                      {selectedId === t.id ? <Check className="h-4 w-4 text-brand-violet" /> : null}
                    </button>
                  ))}
                </div>

                {selected ? (
                  <div className="mt-5">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-medium text-ink-muted">List price</span>
                      <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.03] px-3 focus-within:border-brand-violet/50">
                        <span className="text-ink-faint">$</span>
                        <input
                          type="number"
                          min={0}
                          value={price}
                          onChange={(e) => setPrice(Number(e.target.value))}
                          className="w-full bg-transparent px-2 py-2.5 font-mono text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                        />
                      </div>
                    </label>
                    <button
                      onClick={submit}
                      className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-bg transition-colors hover:bg-zinc-200"
                    >
                      <Tag className="h-4 w-4" />
                      List for {formatUSD(price)}
                    </button>
                  </div>
                ) : null}
              </>
            )}
          </div>

          {/* Payout summary + active listings */}
          <div className="space-y-4 lg:col-span-2">
            <div className="glass p-6">
              <h3 className="text-sm font-semibold text-ink">Your payout</h3>
              {selected ? (
                <div className="mt-4 space-y-2 text-sm">
                  <Line label="List price" value={formatUSD(price)} />
                  <Line label="Organizer royalty (8%)" value={`- ${formatUSD(royalty)}`} />
                  <Line label="Platform fee (2.5%)" value={`- ${formatUSD(fee)}`} />
                  <div className="my-1 h-px bg-white/8" />
                  <Line label="You receive" value={formatUSD(payout)} tone="text-brand-emerald" bold />
                </div>
              ) : (
                <p className="mt-4 text-sm text-ink-muted">Select a ticket to see your payout.</p>
              )}
            </div>

            {listed.length > 0 ? (
              <div className="glass p-6">
                <h3 className="text-sm font-semibold text-ink">Active listings</h3>
                <div className="mt-3 space-y-2">
                  {listed.map((t) => (
                    <div key={t.id} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-sm text-ink">{t.title}</p>
                        <p className="text-xs text-ink-faint">{t.seat}</p>
                      </div>
                      <span className="rounded-full border border-brand-amber/30 bg-brand-amber/10 px-2.5 py-1 text-[0.68rem] font-medium text-brand-amber">
                        {formatUSD(t.listPrice ?? 0)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

function Line({ label, value, tone, bold }: { label: string; value: string; tone?: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={cn("text-ink-muted", bold && "font-medium text-ink")}>{label}</span>
      <span className={cn("font-mono text-ink", tone, bold && "text-base font-semibold")}>{value}</span>
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.03]">
        <Tag className="h-7 w-7 text-ink-faint" />
      </div>
      <p className="mt-5 text-base font-semibold text-ink">Nothing to sell yet</p>
      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">Once you own a ticket you can relist it here anytime. Grab one from the marketplace to get started.</p>
      <Link href="/demo" className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-bg transition-colors hover:bg-zinc-200">
        <Store className="h-4 w-4" />
        Browse the marketplace
      </Link>
    </motion.div>
  );
}
