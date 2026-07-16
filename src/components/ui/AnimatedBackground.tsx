"use client";

import { motion } from "framer-motion";

/**
 * Subtle animated background: a fading dot/grid pattern plus slow-moving
 * gradient orbs. Purely decorative and pointer-events-none.
 */
export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.18] mask-fade-b"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,transparent_35%,#050506_100%)]" />

      {/* Drifting glows — restrained and mostly monochrome */}
      <motion.div
        className="absolute -left-40 top-[-12%] h-[44rem] w-[44rem] rounded-full bg-brand-violet/[0.08] blur-[160px]"
        animate={{ x: [0, 50, 0], y: [0, 40, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-15%] top-[18%] h-[40rem] w-[40rem] rounded-full bg-white/[0.025] blur-[170px]"
        animate={{ x: [0, -44, 0], y: [0, 46, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
