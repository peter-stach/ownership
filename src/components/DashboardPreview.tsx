"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowDownRight,
  ArrowUpRight,
  TrendingUp,
  Users,
  ShieldAlert,
  Activity,
  LayoutDashboard,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import {
  attendanceHeatmap,
  heatmapDays,
  kpis,
  ownershipTimeline,
  resaleVsPrimary,
  royaltyByMonth,
  scalperFlags,
  topVipBuyers,
} from "@/lib/mockData";
import { cn } from "@/lib/utils";

type Tab = "market" | "attendance" | "risk" | "lifecycle";

const tabs: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "market", label: "Market", icon: TrendingUp },
  { id: "attendance", label: "Attendance", icon: Users },
  { id: "risk", label: "Risk & Scalping", icon: ShieldAlert },
  { id: "lifecycle", label: "Lifecycle", icon: Activity },
];

export function DashboardPreview() {
  const [tab, setTab] = useState<Tab>("market");
  const [view, setView] = useState<"organizer" | "fan">("organizer");

  return (
    <section id="demo" className="section scroll-mt-24">
      <div className="container">
        <SectionHeading
          eyebrow="Interactive dashboard"
          title="See the whole lifecycle in one control room"
          description="A live-feel preview of the TPAM console. Switch tabs to explore market, attendance, risk and asset lifecycle — all from realistic sample data."
          icon={LayoutDashboard}
        />

        <Reveal className="mt-14">
          <div className="glass overflow-hidden p-0">
            {/* Toolbar */}
            <div className="flex flex-col gap-4 border-b border-white/8 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-all",
                      tab === t.id
                        ? "bg-white/10 text-ink shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                        : "text-ink-muted hover:text-ink",
                    )}
                  >
                    <t.icon className="h-4 w-4" />
                    {t.label}
                  </button>
                ))}
              </div>

              {/* View toggle */}
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
                {(["organizer", "fan"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setView(v)}
                    className={cn(
                      "relative rounded-full px-4 py-1.5 text-xs font-medium capitalize transition-colors",
                      view === v ? "text-white" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    {view === v ? (
                      <motion.span
                        layoutId="view-pill"
                        className="absolute inset-0 rounded-full bg-brand-gradient"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">{v} View</span>
                  </button>
                ))}
              </div>
            </div>

            {/* KPI strip */}
            <div className="grid grid-cols-2 gap-px bg-white/8 md:grid-cols-3 lg:grid-cols-6">
              {kpis.map((k) => (
                <div key={k.id} className="bg-bg-soft p-4">
                  <p className="text-[0.68rem] uppercase tracking-wide text-ink-faint">{k.label}</p>
                  <p className="mt-1.5 font-mono text-xl font-semibold text-ink">{k.value}</p>
                  <p
                    className={cn(
                      "mt-1 inline-flex items-center gap-1 text-xs",
                      k.trend === "down" ? "text-brand-emerald" : "text-brand-emerald",
                    )}
                  >
                    {k.trend === "down" ? (
                      <ArrowDownRight className="h-3 w-3" />
                    ) : (
                      <ArrowUpRight className="h-3 w-3" />
                    )}
                    {k.delta}
                  </p>
                </div>
              ))}
            </div>

            {/* Panel body */}
            <div className="p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-xs text-ink-faint">
                <span className="inline-flex h-2 w-2 animate-pulse-glow rounded-full bg-brand-emerald" />
                {view === "organizer"
                  ? "Organizer view · full market, revenue and audience intelligence"
                  : "Fan view · your assets, transfers and verified entry"}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  {tab === "market" ? <MarketPanel /> : null}
                  {tab === "attendance" ? <AttendancePanel /> : null}
                  {tab === "risk" ? <RiskPanel /> : null}
                  {tab === "lifecycle" ? <LifecyclePanel /> : null}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- Panels --------------------------------- */

function PanelCard({
  title,
  subtitle,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-white/8 bg-white/[0.02] p-5", className)}>
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-ink">{title}</h4>
        {subtitle ? <p className="mt-0.5 text-xs text-ink-faint">{subtitle}</p> : null}
      </div>
      {children}
    </div>
  );
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-bg-raised/95 px-3 py-2 text-xs shadow-glow backdrop-blur">
      <p className="mb-1 font-medium text-ink">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="flex items-center gap-2 text-ink-muted">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize">{p.name}:</span>
          <span className="font-mono text-ink">€{p.value}</span>
        </p>
      ))}
    </div>
  );
}

function MarketPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <PanelCard
        title="Resale price vs primary price"
        subtitle="Secondary market willingness-to-pay over face value"
        className="lg:col-span-3"
      >
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={resaleVsPrimary} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="resaleFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5bbcd0" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#5bbcd0" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="primaryFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f8fd4" stopOpacity={0.32} />
                  <stop offset="100%" stopColor="#4f8fd4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="month" stroke="#6b7185" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#6b7185" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="resale"
                name="Resale"
                stroke="#5bbcd0"
                strokeWidth={2}
                fill="url(#resaleFill)"
              />
              <Area
                type="monotone"
                dataKey="primary"
                name="Primary"
                stroke="#4f8fd4"
                strokeWidth={2}
                fill="url(#primaryFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 flex items-center gap-5 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-cyan" /> Resale
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-violet" /> Primary
          </span>
        </div>
      </PanelCard>

      <PanelCard
        title="Royalty revenue"
        subtitle="Automatic organizer share (€ thousands)"
        className="lg:col-span-2"
      >
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={royaltyByMonth} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="royaltyFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34c48a" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#1f875f" stopOpacity={0.45} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="month" stroke="#6b7185" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#6b7185" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
                content={<ChartTooltip />}
              />
              <Bar dataKey="royalty" name="Royalty" radius={[6, 6, 0, 0]} fill="url(#royaltyFill)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </PanelCard>
    </div>
  );
}

function AttendancePanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <PanelCard
        title="Attendance heatmap"
        subtitle="Verified check-ins by section across matchdays"
        className="lg:col-span-3"
      >
        <div className="overflow-x-auto">
          <div className="min-w-[420px]">
            <div className="mb-2 grid grid-cols-[110px_repeat(8,1fr)] gap-1.5 text-[0.65rem] text-ink-faint">
              <span />
              {heatmapDays.map((d) => (
                <span key={d} className="text-center">
                  {d}
                </span>
              ))}
            </div>
            {attendanceHeatmap.map((row) => (
              <div
                key={row.section}
                className="mb-1.5 grid grid-cols-[110px_repeat(8,1fr)] items-center gap-1.5"
              >
                <span className="truncate text-xs text-ink-muted">{row.section}</span>
                {row.values.map((v, i) => (
                  <div
                    key={i}
                    className="group relative h-7 rounded-md"
                    style={{
                      background: `rgba(52, 196, 138, ${0.12 + (v / 100) * 0.8})`,
                    }}
                    title={`${row.section} · ${heatmapDays[i]} · ${v}%`}
                  >
                    <span className="pointer-events-none absolute inset-0 grid place-items-center text-[0.6rem] font-medium text-white/0 transition-colors group-hover:text-white/90">
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            ))}
            <div className="mt-3 flex items-center gap-2 text-[0.65rem] text-ink-faint">
              Low
              <span className="h-2.5 w-24 rounded-full bg-gradient-to-r from-brand-emerald/20 to-brand-emerald" />
              High
            </div>
          </div>
        </div>
      </PanelCard>

      <PanelCard title="Top VIP buyers" subtitle="Ranked by lifetime value & guest score" className="lg:col-span-2">
        <div className="space-y-2.5">
          {topVipBuyers.map((b) => (
            <div
              key={b.name}
              className="flex items-center justify-between rounded-xl border border-white/6 bg-white/[0.02] px-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">{b.name}</p>
                <p className="text-[0.7rem] text-ink-faint">
                  {b.segment} · {b.events} events
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-ink-muted">{b.lifetime}</span>
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-violet/15 font-mono text-xs font-semibold text-brand-violet">
                  {b.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </PanelCard>
    </div>
  );
}

function RiskPanel() {
  const riskTone: Record<string, string> = {
    High: "text-red-400 border-red-400/30 bg-red-400/10",
    Elevated: "text-brand-amber border-brand-amber/30 bg-brand-amber/10",
    Watch: "text-ink-muted border-white/12 bg-white/[0.04]",
  };
  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <PanelCard
        title="Scalper detection"
        subtitle="Behavioral signals flagged by the anti-scalping model"
        className="lg:col-span-3"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[440px] text-left text-sm">
            <thead>
              <tr className="text-[0.68rem] uppercase tracking-wide text-ink-faint">
                <th className="pb-3 font-medium">Actor</th>
                <th className="pb-3 font-medium">Signals</th>
                <th className="pb-3 text-right font-medium">Volume</th>
                <th className="pb-3 text-right font-medium">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {scalperFlags.map((s) => (
                <tr key={s.actor} className="text-ink-muted">
                  <td className="py-3 font-mono text-xs text-ink">{s.actor}</td>
                  <td className="py-3 text-xs">{s.signals}</td>
                  <td className="py-3 text-right font-mono text-xs">{s.volume}</td>
                  <td className="py-3 text-right">
                    <span
                      className={cn(
                        "inline-flex rounded-full border px-2 py-0.5 text-[0.68rem] font-medium",
                        riskTone[s.risk],
                      )}
                    >
                      {s.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PanelCard>

      <PanelCard title="No-show risk" subtitle="Predicted empty premium seats" className="lg:col-span-2">
        <div className="flex h-full flex-col items-center justify-center">
          <RadialGauge value={4.6} />
          <p className="mt-4 text-center text-xs text-ink-muted">
            <span className="font-semibold text-brand-emerald">-1.1 pts</span> vs last cycle after
            reactivating dead VIP inventory.
          </p>
        </div>
      </PanelCard>
    </div>
  );
}

function RadialGauge({ value }: { value: number }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(value / 20, 1); // scale: 20% no-show = full ring
  const offset = circumference * (1 - pct);
  return (
    <div className="relative grid h-40 w-40 place-items-center">
      <svg className="h-40 w-40 -rotate-90" viewBox="0 0 130 130">
        <circle cx="65" cy="65" r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="10" />
        <motion.circle
          cx="65"
          cy="65"
          r={radius}
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#34c48a" />
            <stop offset="1" stopColor="#5bbcd0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <p className="font-mono text-3xl font-semibold text-ink">{value}%</p>
        <p className="text-[0.65rem] uppercase tracking-wide text-ink-faint">risk</p>
      </div>
    </div>
  );
}

function LifecyclePanel() {
  const kindMeta: Record<string, { tone: string; label: string }> = {
    issue: { tone: "bg-brand-violet", label: "Issue" },
    purchase: { tone: "bg-brand-cyan", label: "Primary" },
    transfer: { tone: "bg-brand-indigo", label: "Transfer" },
    resale: { tone: "bg-brand-emerald", label: "Resale" },
    checkin: { tone: "bg-brand-amber", label: "Check-in" },
  };
  return (
    <PanelCard title="Asset lifecycle" subtitle="Token #TPAM-8F21 · Section A · Seat 12">
      <ol className="relative ml-2 space-y-5 border-l border-white/10 pl-6">
        {ownershipTimeline.map((e, i) => (
          <motion.li
            key={e.id}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="relative"
          >
            <span
              className={cn(
                "absolute -left-[1.95rem] top-1 h-3 w-3 rounded-full ring-4 ring-bg-soft",
                kindMeta[e.kind].tone,
              )}
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-ink">{e.label}</p>
                <p className="text-xs text-ink-faint">{e.actor}</p>
              </div>
              <div className="flex items-center gap-3">
                {e.amount ? (
                  <span className="font-mono text-sm text-brand-emerald">{e.amount}</span>
                ) : null}
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[0.68rem] text-ink-muted">
                  {e.timestamp}
                </span>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </PanelCard>
  );
}
