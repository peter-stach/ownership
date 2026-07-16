"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Coins,
  Loader2,
  Sparkles,
  Wallet,
  RotateCcw,
  ArrowLeftRight,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { assets, owners } from "@/lib/demoData";
import { formatEUR, cn } from "@/lib/utils";

const PLATFORM_FEE_PCT = 2.5;

function randomHash() {
  const hex = "0123456789abcdef";
  let h = "0x";
  for (let i = 0; i < 12; i++) h += hex[Math.floor(Math.random() * 16)];
  return h;
}

type Phase = "idle" | "processing" | "done";

export function TransferSimulator() {
  const [assetId, setAssetId] = useState(assets[0].id);
  const [newOwner, setNewOwner] = useState("Lucia Varga");
  const [price, setPrice] = useState(240);
  const [phase, setPhase] = useState<Phase>("idle");
  const [hash, setHash] = useState<string>("");

  const asset = assets.find((a) => a.id === assetId)!;
  const ownerOptions = owners.filter((o) => o.name !== asset.currentOwner && o.role !== "Issuer");

  const { royalty, platformFee, sellerPayout } = useMemo(() => {
    const p = Math.max(price, 0);
    const royalty = (p * asset.royaltyPct) / 100;
    const platformFee = (p * PLATFORM_FEE_PCT) / 100;
    const sellerPayout = Math.max(p - royalty - platformFee, 0);
    return { royalty, platformFee, sellerPayout };
  }, [price, asset.royaltyPct]);

  function simulate() {
    setPhase("processing");
    setTimeout(() => {
      setHash(randomHash());
      setPhase("done");
    }, 1400);
  }

  function reset() {
    setPhase("idle");
    setHash("");
  }

  return (
    <div className="glass overflow-hidden p-6">
      <div className="mb-5 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl border border-white/8 bg-white/[0.03]">
          <ArrowLeftRight className="h-[18px] w-[18px] text-brand-violet" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Transfer Simulator</p>
          <p className="text-xs text-ink-faint">Model a controlled resale in real time</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {phase !== "done" ? (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
          >
            <Field label="Asset">
              <select
                value={assetId}
                onChange={(e) => {
                  setAssetId(e.target.value);
                  const a = assets.find((x) => x.id === e.target.value)!;
                  setPrice(a.currentValue + 12);
                }}
                className="w-full appearance-none rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-violet/50"
              >
                {assets.map((a) => (
                  <option key={a.id} value={a.id} className="bg-bg-raised">
                    {a.name} · {a.seat}
                  </option>
                ))}
              </select>
            </Field>

            <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3">
              <Avatar name={asset.currentOwner} size="sm" />
              <div className="text-xs">
                <p className="text-ink-faint">Current owner</p>
                <p className="font-medium text-ink">{asset.currentOwner}</p>
              </div>
              <ArrowRight className="mx-1 h-4 w-4 text-ink-faint" />
              <Avatar name={newOwner} size="sm" />
              <div className="text-xs">
                <p className="text-ink-faint">New owner</p>
                <p className="font-medium text-ink">{newOwner}</p>
              </div>
            </div>

            <Field label="New owner">
              <select
                value={newOwner}
                onChange={(e) => setNewOwner(e.target.value)}
                className="w-full appearance-none rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-violet/50"
              >
                {ownerOptions.map((o) => (
                  <option key={o.id} value={o.name} className="bg-bg-raised">
                    {o.name} · {o.role}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Transfer price">
              <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.03] px-3 focus-within:border-brand-violet/50">
                <span className="text-ink-faint">€</span>
                <input
                  type="number"
                  min={0}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-transparent px-2 py-2.5 font-mono text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="text-[0.68rem] text-ink-faint">{asset.royaltyPct}% royalty</span>
              </div>
            </Field>

            {/* Live results */}
            <div className="grid grid-cols-3 gap-2">
              <Result label="Seller payout" value={formatEUR(sellerPayout, { maximumFractionDigits: 2 })} tone="text-brand-cyan" />
              <Result label="Organizer royalty" value={formatEUR(royalty, { maximumFractionDigits: 2 })} tone="text-brand-emerald" />
              <Result label="Platform fee" value={formatEUR(platformFee, { maximumFractionDigits: 2 })} tone="text-ink" />
            </div>

            <button
              onClick={simulate}
              disabled={phase === "processing"}
              className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-bg transition-colors hover:bg-zinc-200 disabled:opacity-70"
            >
              {phase === "processing" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Anchoring ownership…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Simulate transfer
                </>
              )}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-4 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="grid h-16 w-16 place-items-center rounded-full bg-brand-emerald/15 ring-1 ring-brand-emerald/40"
            >
              <Check className="h-8 w-8 text-brand-emerald" />
            </motion.div>
            <p className="mt-4 text-base font-semibold text-ink">Ownership transferred</p>
            <p className="mt-1 text-sm text-ink-muted">
              {asset.name} is now owned by <span className="text-ink">{newOwner}</span>
            </p>

            <div className="mt-5 w-full space-y-2">
              <Row icon={Wallet} label="Seller payout" value={formatEUR(sellerPayout, { maximumFractionDigits: 2 })} />
              <Row icon={Coins} label="Organizer royalty" value={formatEUR(royalty, { maximumFractionDigits: 2 })} tone="text-brand-emerald" />
              <Row icon={Sparkles} label="Platform fee" value={formatEUR(platformFee, { maximumFractionDigits: 2 })} />
            </div>

            <div className="mt-4 w-full rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5 text-left">
              <p className="text-[0.62rem] uppercase tracking-wide text-ink-faint">Verification hash</p>
              <p className="mt-0.5 break-all font-mono text-xs text-brand-cyan">{hash}</p>
            </div>

            <button
              onClick={reset}
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 text-sm font-medium text-ink transition-colors hover:bg-white/[0.08]"
            >
              <RotateCcw className="h-4 w-4" />
              Run another transfer
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-ink-muted">{label}</span>
      {children}
    </label>
  );
}

function Result({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
      <p className="text-[0.6rem] uppercase tracking-wide text-ink-faint">{label}</p>
      <p className={cn("mt-1 font-mono text-sm font-semibold", tone)}>{value}</p>
    </div>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  tone = "text-ink",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  tone?: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/6 bg-white/[0.02] px-3 py-2">
      <span className="inline-flex items-center gap-2 text-sm text-ink-muted">
        <Icon className="h-4 w-4 text-ink-faint" />
        {label}
      </span>
      <span className={cn("font-mono text-sm", tone)}>{value}</span>
    </div>
  );
}
