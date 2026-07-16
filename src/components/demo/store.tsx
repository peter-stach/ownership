"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, X } from "lucide-react";
import { events, type TpamEvent } from "@/lib/tpamData";
import { cn } from "@/lib/utils";

/* --------------------------------- Types ---------------------------------- */

export type TicketStatus = "owned" | "listed";

export type OwnedTicket = {
  id: string;
  eventId: string;
  title: string;
  league: string;
  category: string;
  date: string;
  venue: string;
  city: string;
  seat: string;
  gradient: string;
  price: number;
  status: TicketStatus;
  listPrice?: number;
  hash: string;
  purchasedAt: string;
};

export type ActivityItem = {
  id: string;
  type: "Purchase" | "Transfer" | "Listing" | "Delisting" | "Verification";
  title: string;
  detail: string;
  hash: string;
  timestamp: string;
  amount?: number;
};

type ToastKind = "success" | "info";
type Toast = { id: string; message: string; kind: ToastKind };

type Store = {
  tickets: OwnedTicket[];
  activity: ActivityItem[];
  buy: (event: TpamEvent) => OwnedTicket;
  transfer: (ticketId: string, toName: string) => void;
  list: (ticketId: string, price: number) => void;
  delist: (ticketId: string) => void;
  toast: (message: string, kind?: ToastKind) => void;
};

/* -------------------------------- Helpers --------------------------------- */

function randHash() {
  const hex = "0123456789abcdef";
  let h = "0x";
  for (let i = 0; i < 4; i++) h += hex[Math.floor(Math.random() * 16)];
  h += "…";
  for (let i = 0; i < 4; i++) h += hex[Math.floor(Math.random() * 16)];
  return h;
}

const sections = ["A", "B", "C", "N", "VIP"];
function randSeat() {
  const s = sections[Math.floor(Math.random() * sections.length)];
  const row = Math.floor(Math.random() * 24) + 1;
  const seat = Math.floor(Math.random() * 30) + 1;
  return `Sec ${s} · Row ${row} · Seat ${seat}`;
}

function ticketFromEvent(event: TpamEvent): OwnedTicket {
  return {
    id: `tkt_${Math.random().toString(36).slice(2, 9)}`,
    eventId: event.id,
    title: event.title,
    league: event.league,
    category: event.category,
    date: event.date,
    venue: event.venue,
    city: event.city,
    seat: randSeat(),
    gradient: event.gradient,
    price: event.priceFrom,
    status: "owned",
    hash: randHash(),
    purchasedAt: "Just now",
  };
}

/* --------------------------------- Seed ----------------------------------- */

function seedTickets(): OwnedTicket[] {
  const derby = events.find((e) => e.id === "slovan-trnava")!;
  const mamma = events.find((e) => e.id === "mamma-mia")!;
  return [
    { ...ticketFromEvent(derby), seat: "Sec A · Row 6 · Seat 12", price: 25, hash: "0x9fc2…10a4", purchasedAt: "2 days ago" },
    { ...ticketFromEvent(mamma), seat: "Sec B · Row 14 · Seat 8", status: "listed", listPrice: 36, price: 29, hash: "0x3d7b…44af", purchasedAt: "1 week ago" },
  ];
}

function seedActivity(): ActivityItem[] {
  return [
    { id: "a1", type: "Purchase", title: "Slovan Bratislava — Spartak Trnava", detail: "Bought · Sec A · Row 6", hash: "0x9fc2…10a4", timestamp: "2 days ago", amount: 25 },
    { id: "a2", type: "Listing", title: "Mamma Mia!", detail: "Listed for resale", hash: "0x3d7b…44af", timestamp: "1 week ago", amount: 36 },
    { id: "a3", type: "Verification", title: "Slovan Bratislava — Spartak Trnava", detail: "Ownership verified on-chain", hash: "0xa61c…9be2", timestamp: "1 week ago" },
  ];
}

/* -------------------------------- Context --------------------------------- */

const StoreContext = createContext<Store | null>(null);

export function useTickets() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useTickets must be used within TicketsProvider");
  return ctx;
}

export function TicketsProvider({ children }: { children: React.ReactNode }) {
  const [tickets, setTickets] = useState<OwnedTicket[]>(seedTickets);
  const [activity, setActivity] = useState<ActivityItem[]>(seedActivity);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((message: string, kind: ToastKind = "success") => {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((t) => [...t, { id, message, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const logActivity = useCallback((item: Omit<ActivityItem, "id">) => {
    setActivity((a) => [{ ...item, id: Math.random().toString(36).slice(2, 9) }, ...a]);
  }, []);

  const buy = useCallback(
    (event: TpamEvent) => {
      const ticket = ticketFromEvent(event);
      setTickets((t) => [ticket, ...t]);
      logActivity({
        type: "Purchase",
        title: event.title,
        detail: `Minted · ${ticket.seat}`,
        hash: ticket.hash,
        timestamp: "Just now",
        amount: ticket.price,
      });
      toast(`Ticket minted — ${event.title}`);
      return ticket;
    },
    [logActivity, toast],
  );

  const transfer = useCallback(
    (ticketId: string, toName: string) => {
      let moved: OwnedTicket | undefined;
      setTickets((t) => {
        moved = t.find((x) => x.id === ticketId);
        return t.filter((x) => x.id !== ticketId);
      });
      if (moved) {
        logActivity({
          type: "Transfer",
          title: moved.title,
          detail: `Transferred to ${toName}`,
          hash: randHash(),
          timestamp: "Just now",
        });
        toast(`Transferred to ${toName}`);
      }
    },
    [logActivity, toast],
  );

  const list = useCallback(
    (ticketId: string, price: number) => {
      let target: OwnedTicket | undefined;
      setTickets((t) =>
        t.map((x) => {
          if (x.id === ticketId) {
            target = x;
            return { ...x, status: "listed" as const, listPrice: price };
          }
          return x;
        }),
      );
      if (target) {
        logActivity({
          type: "Listing",
          title: target.title,
          detail: "Listed for resale",
          hash: randHash(),
          timestamp: "Just now",
          amount: price,
        });
        toast(`Listed for €${price}`);
      }
    },
    [logActivity, toast],
  );

  const delist = useCallback(
    (ticketId: string) => {
      let target: OwnedTicket | undefined;
      setTickets((t) =>
        t.map((x) => {
          if (x.id === ticketId) {
            target = x;
            return { ...x, status: "owned" as const, listPrice: undefined };
          }
          return x;
        }),
      );
      if (target) {
        logActivity({
          type: "Delisting",
          title: target.title,
          detail: "Removed from resale",
          hash: randHash(),
          timestamp: "Just now",
        });
        toast("Listing removed");
      }
    },
    [logActivity, toast],
  );

  const value = useMemo<Store>(
    () => ({ tickets, activity, buy, transfer, list, delist, toast }),
    [tickets, activity, buy, transfer, list, delist, toast],
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <Toaster toasts={toasts} onClose={(id) => setToasts((t) => t.filter((x) => x.id !== id))} />
    </StoreContext.Provider>
  );
}

/* -------------------------------- Toaster --------------------------------- */

function Toaster({ toasts, onClose }: { toasts: Toast[]; onClose: (id: string) => void }) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-white/10 bg-bg-raised/95 p-3.5 shadow-glow backdrop-blur-xl"
          >
            <span
              className={cn(
                "grid h-8 w-8 shrink-0 place-items-center rounded-lg",
                t.kind === "success" ? "bg-brand-emerald/15 text-brand-emerald" : "bg-brand-cyan/15 text-brand-cyan",
              )}
            >
              {t.kind === "success" ? <CheckCircle2 className="h-4 w-4" /> : <Info className="h-4 w-4" />}
            </span>
            <p className="flex-1 text-sm text-ink">{t.message}</p>
            <button
              onClick={() => onClose(t.id)}
              className="grid h-6 w-6 place-items-center rounded-md text-ink-faint transition-colors hover:text-ink"
              aria-label="Dismiss"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
