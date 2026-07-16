"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  ArrowLeftRight,
  Tag,
  Undo2,
  ShieldCheck,
  Activity as ActivityIcon,
} from "lucide-react";
import { PageHeader } from "@/components/demo/PageHeader";
import { useTickets, type ActivityItem } from "@/components/demo/store";
import { formatUSD, cn } from "@/lib/utils";

const meta: Record<
  ActivityItem["type"],
  { icon: React.ComponentType<{ className?: string }>; tone: string; bg: string }
> = {
  Purchase: { icon: ShoppingBag, tone: "text-brand-cyan", bg: "bg-brand-cyan/12" },
  Transfer: { icon: ArrowLeftRight, tone: "text-brand-violet", bg: "bg-brand-violet/12" },
  Listing: { icon: Tag, tone: "text-brand-amber", bg: "bg-brand-amber/12" },
  Delisting: { icon: Undo2, tone: "text-ink-muted", bg: "bg-white/[0.05]" },
  Verification: { icon: ShieldCheck, tone: "text-brand-emerald", bg: "bg-brand-emerald/12" },
};

export default function ActivityPage() {
  const { activity } = useTickets();

  return (
    <div>
      <PageHeader
        title="Activity"
        description="Every purchase, transfer and sale — cryptographically verified and permanently recorded."
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-emerald/25 bg-brand-emerald/10 px-3 py-1.5 text-sm font-medium text-brand-emerald">
          <ShieldCheck className="h-4 w-4" /> All verified on-chain
        </span>
      </PageHeader>

      {activity.length === 0 ? (
        <div className="glass flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.03]">
            <ActivityIcon className="h-7 w-7 text-ink-faint" />
          </div>
          <p className="mt-5 text-base font-semibold text-ink">No activity yet</p>
          <p className="mt-1.5 max-w-sm text-sm text-ink-muted">Buy or sell a ticket and your on-chain activity will show up here.</p>
        </div>
      ) : (
        <div className="glass p-2 sm:p-4">
          <ol className="relative ml-3 space-y-1 border-l border-white/8 pl-6">
            {activity.map((e, i) => {
              const m = meta[e.type];
              return (
                <motion.li
                  key={e.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(i * 0.04, 0.3) }}
                  className="relative rounded-xl py-3 pr-2 transition-colors hover:bg-white/[0.02]"
                >
                  <span className={cn("absolute -left-[2.1rem] top-3.5 grid h-7 w-7 place-items-center rounded-full ring-4 ring-bg-soft", m.bg)}>
                    <m.icon className={cn("h-3.5 w-3.5", m.tone)} />
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">
                        <span className={cn("mr-1.5", m.tone)}>{e.type}</span>
                        · {e.title}
                      </p>
                      <p className="text-xs text-ink-faint">{e.detail}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {e.amount ? <span className="font-mono text-sm text-ink">{formatUSD(e.amount)}</span> : null}
                      <span className="font-mono text-[0.68rem] text-ink-faint">{e.hash}</span>
                      <span className="whitespace-nowrap text-[0.68rem] text-ink-faint">{e.timestamp}</span>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
