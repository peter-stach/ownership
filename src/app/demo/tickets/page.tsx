"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  QrCode as QrIcon,
  ArrowLeftRight,
  Tag,
  Ticket,
  CalendarDays,
  MapPin,
  Store,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/demo/PageHeader";
import { QrCode } from "@/components/demo/wallet/QrCode";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useTickets, type OwnedTicket } from "@/components/demo/store";
import { formatUSD, cn } from "@/lib/utils";

type Mode = "pass" | "transfer" | "sell";

export default function TicketsPage() {
  const { tickets, transfer, list, delist } = useTickets();
  const [active, setActive] = useState<OwnedTicket | null>(null);
  const [mode, setMode] = useState<Mode>("pass");
  const [recipient, setRecipient] = useState("");
  const [price, setPrice] = useState(0);

  function open(ticket: OwnedTicket, m: Mode) {
    setActive(ticket);
    setMode(m);
    setRecipient("");
    setPrice(Math.round(ticket.price * 1.2));
  }

  const totalValue = tickets.reduce((s, t) => s + (t.status === "listed" ? t.listPrice ?? t.price : t.price), 0);

  return (
    <div>
      <PageHeader
        title="My Tickets"
        description="Your verified tickets, ready to use, transfer or resell — all provably yours."
      >
        {tickets.length > 0 ? (
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-sm text-ink-muted">
              {tickets.length} ticket{tickets.length === 1 ? "" : "s"}
            </span>
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-sm text-ink-muted">
              {formatUSD(totalValue)} value
            </span>
          </div>
        ) : null}
      </PageHeader>

      {tickets.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tickets.map((t, i) => (
            <TicketCard key={t.id} ticket={t} index={i} onOpen={open} />
          ))}
        </div>
      )}

      {/* Action dialog */}
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-md">
          {active ? (
            <>
              {mode === "pass" ? (
                <PassView ticket={active} />
              ) : mode === "transfer" ? (
                <TransferView
                  ticket={active}
                  recipient={recipient}
                  setRecipient={setRecipient}
                  onConfirm={() => {
                    transfer(active.id, recipient.trim() || "a friend");
                    setActive(null);
                  }}
                />
              ) : (
                <SellView
                  ticket={active}
                  price={price}
                  setPrice={setPrice}
                  onList={() => {
                    list(active.id, price);
                    setActive(null);
                  }}
                  onDelist={() => {
                    delist(active.id);
                    setActive(null);
                  }}
                />
              )}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ------------------------------ Ticket card ------------------------------- */

function TicketCard({
  ticket,
  index,
  onOpen,
}: {
  ticket: OwnedTicket;
  index: number;
  onOpen: (t: OwnedTicket, m: Mode) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.45 }}
      className="glass overflow-hidden p-0"
    >
      <div className={cn("relative bg-gradient-to-br p-4", ticket.gradient)}>
        <div className="flex items-start justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-wider text-white backdrop-blur">
            {ticket.league}
          </span>
          {ticket.status === "listed" ? (
            <span className="rounded-full border border-brand-amber/40 bg-brand-amber/15 px-2.5 py-1 text-[0.66rem] font-medium text-brand-amber">
              Listed · {formatUSD(ticket.listPrice ?? 0)}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-brand-emerald/40 bg-brand-emerald/15 px-2.5 py-1 text-[0.66rem] font-medium text-brand-emerald">
              <ShieldCheck className="h-3.5 w-3.5" /> Owned
            </span>
          )}
        </div>
        <p className="mt-4 text-base font-semibold leading-snug text-white">{ticket.title}</p>
        <p className="mt-1 font-mono text-sm text-white/80">{ticket.seat}</p>
      </div>

      <div className="p-4">
        <div className="space-y-1.5 text-sm text-ink-muted">
          <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-ink-faint" /> {ticket.date}</p>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-ink-faint" /> {ticket.venue}, {ticket.city}</p>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-3 text-xs">
          <span className="text-ink-faint">Paid {formatUSD(ticket.price)}</span>
          <span className="font-mono text-ink-faint">{ticket.hash}</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <ActionBtn icon={QrIcon} label="Pass" onClick={() => onOpen(ticket, "pass")} />
          <ActionBtn icon={ArrowLeftRight} label="Transfer" onClick={() => onOpen(ticket, "transfer")} />
          <ActionBtn
            icon={Tag}
            label={ticket.status === "listed" ? "Listed" : "Sell"}
            highlight={ticket.status !== "listed"}
            onClick={() => onOpen(ticket, "sell")}
          />
        </div>
      </div>
    </motion.div>
  );
}

function ActionBtn({
  icon: Icon,
  label,
  onClick,
  highlight,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
  highlight?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border text-xs font-medium transition-colors",
        highlight
          ? "border-transparent bg-white text-bg hover:bg-zinc-200"
          : "border-white/10 bg-white/[0.04] text-ink hover:bg-white/[0.08]",
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

/* -------------------------------- Views ----------------------------------- */

function PassView({ ticket }: { ticket: OwnedTicket }) {
  return (
    <>
      <DialogHeader>
        <DialogTitle>{ticket.title}</DialogTitle>
        <DialogDescription>{ticket.seat} · {ticket.date}</DialogDescription>
      </DialogHeader>
      <div className="flex flex-col items-center gap-3 py-2">
        <div className="rounded-2xl border border-white/10 bg-white p-3">
          <QrCode seed={ticket.id} className="h-40 w-40" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-emerald/30 bg-brand-emerald/10 px-3 py-1 text-xs font-medium text-brand-emerald">
          <ShieldCheck className="h-3.5 w-3.5" /> Verified for entry
        </span>
        <p className="font-mono text-[0.7rem] text-ink-faint">{ticket.hash}</p>
      </div>
    </>
  );
}

function TransferView({
  ticket,
  recipient,
  setRecipient,
  onConfirm,
}: {
  ticket: OwnedTicket;
  recipient: string;
  setRecipient: (v: string) => void;
  onConfirm: () => void;
}) {
  return (
    <>
      <DialogHeader>
        <DialogTitle>Transfer ticket</DialogTitle>
        <DialogDescription>Send {ticket.title} to someone instantly and securely.</DialogDescription>
      </DialogHeader>
      <label className="mt-2 block">
        <span className="mb-1.5 block text-xs font-medium text-ink-muted">Recipient email or name</span>
        <input
          autoFocus
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="e.g. jamie@email.com"
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-violet/50 placeholder:text-ink-faint"
        />
      </label>
      <div className="mt-2 flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5 text-xs text-ink-muted">
        <ShieldCheck className="h-4 w-4 text-brand-emerald" />
        Ownership moves on-chain — the recipient gets a verified pass instantly.
      </div>
      <button
        onClick={onConfirm}
        className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-bg transition-colors hover:bg-zinc-200"
      >
        <ArrowLeftRight className="h-4 w-4" />
        Send ticket
      </button>
    </>
  );
}

function SellView({
  ticket,
  price,
  setPrice,
  onList,
  onDelist,
}: {
  ticket: OwnedTicket;
  price: number;
  setPrice: (v: number) => void;
  onList: () => void;
  onDelist: () => void;
}) {
  const isListed = ticket.status === "listed";
  const royalty = Math.round(price * 0.08);
  const fee = Math.round(price * 0.025);
  const payout = Math.max(price - royalty - fee, 0);

  if (isListed) {
    return (
      <>
        <DialogHeader>
          <DialogTitle>Listed for resale</DialogTitle>
          <DialogDescription>{ticket.title} is live on the marketplace at {formatUSD(ticket.listPrice ?? 0)}.</DialogDescription>
        </DialogHeader>
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-brand-amber/25 bg-brand-amber/10 px-3 py-2.5 text-sm text-brand-amber">
          <Tag className="h-4 w-4" /> Active listing · buyers can purchase it now.
        </div>
        <button
          onClick={onDelist}
          className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] text-sm font-semibold text-ink transition-colors hover:bg-white/[0.08]"
        >
          <X className="h-4 w-4" />
          Remove listing
        </button>
      </>
    );
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Sell your ticket</DialogTitle>
        <DialogDescription>List {ticket.title} on the open marketplace at a fair price.</DialogDescription>
      </DialogHeader>
      <label className="mt-2 block">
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
      <div className="mt-3 space-y-1.5 rounded-xl border border-white/8 bg-white/[0.02] p-3 text-xs">
        <Line label="You receive" value={formatUSD(payout)} tone="text-brand-emerald" />
        <Line label="Organizer royalty (8%)" value={formatUSD(royalty)} />
        <Line label="Platform fee (2.5%)" value={formatUSD(fee)} />
      </div>
      <button
        onClick={onList}
        className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-bg transition-colors hover:bg-zinc-200"
      >
        <Tag className="h-4 w-4" />
        List for {formatUSD(price)}
      </button>
    </>
  );
}

function Line({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-muted">{label}</span>
      <span className={cn("font-mono text-ink", tone)}>{value}</span>
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.03]">
        <Ticket className="h-7 w-7 text-ink-faint" />
      </div>
      <p className="mt-5 text-base font-semibold text-ink">No tickets yet</p>
      <p className="mt-1.5 max-w-sm text-sm text-ink-muted">Browse the marketplace and grab tickets to the events you love — they'll appear here instantly.</p>
      <Link href="/demo" className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-bg transition-colors hover:bg-zinc-200">
        <Store className="h-4 w-4" />
        Browse the marketplace
      </Link>
    </motion.div>
  );
}
