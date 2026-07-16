"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Sparkline } from "./Sparkline";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  delta,
  trend,
  spark,
  accent = "#4f8fd4",
  index = 0,
}: {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  spark: number[];
  accent?: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="glass glass-hover group relative overflow-hidden p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[0.72rem] font-medium uppercase tracking-wide text-ink-faint">
          {label}
        </p>
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[0.68rem] font-medium",
            trend === "up"
              ? "bg-brand-emerald/10 text-brand-emerald"
              : "bg-brand-emerald/10 text-brand-emerald",
          )}
        >
          {trend === "up" ? (
            <ArrowUpRight className="h-3 w-3" />
          ) : (
            <ArrowDownRight className="h-3 w-3" />
          )}
          {delta}
        </span>
      </div>
      <p className="mt-3 font-mono text-2xl font-semibold text-ink">{value}</p>
      <div className="mt-3">
        <Sparkline data={spark} color={accent} width={220} height={40} className="w-full" />
      </div>
    </motion.div>
  );
}
