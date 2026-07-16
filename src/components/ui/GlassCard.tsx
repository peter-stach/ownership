import { cn } from "@/lib/utils";

/**
 * Reusable glass surface card with an optional hover glow.
 */
export function GlassCard({
  children,
  className,
  hover = true,
  glow,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "violet" | "cyan" | "emerald" | "none";
}) {
  const glowRing =
    glow === "violet"
      ? "before:bg-brand-violet/20"
      : glow === "cyan"
        ? "before:bg-brand-cyan/20"
        : glow === "emerald"
          ? "before:bg-brand-emerald/20"
          : "before:bg-transparent";

  return (
    <div
      className={cn(
        "glass p-6",
        hover && "glass-hover",
        glow && glow !== "none" &&
          "before:pointer-events-none before:absolute before:-inset-px before:-z-10 before:rounded-3xl before:opacity-0 before:blur-2xl before:transition-opacity before:duration-500 hover:before:opacity-100",
        glow && glow !== "none" && glowRing,
        className,
      )}
    >
      {children}
    </div>
  );
}
