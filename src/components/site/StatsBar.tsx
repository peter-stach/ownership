"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/tpamData";

export function StatsBar() {
  return (
    <div className="glass grid grid-cols-2 gap-px overflow-hidden bg-white/8 p-0 lg:grid-cols-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.5 }}
          className="bg-bg-soft/60 p-6 text-center"
        >
          <p className="font-mono text-3xl font-semibold text-gradient sm:text-4xl">{s.value}</p>
          <p className="mt-1.5 text-sm text-ink-muted">{s.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
