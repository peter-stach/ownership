import { cn } from "@/lib/utils";

type BadgeTone = "violet" | "cyan" | "emerald" | "amber" | "neutral";

const tones: Record<BadgeTone, string> = {
  violet: "border-brand-violet/30 bg-brand-violet/10 text-brand-violet",
  cyan: "border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan",
  emerald: "border-brand-emerald/30 bg-brand-emerald/10 text-brand-emerald",
  amber: "border-brand-amber/30 bg-brand-amber/10 text-brand-amber",
  neutral: "border-white/12 bg-white/[0.05] text-ink-muted",
};

export function Badge({
  children,
  tone = "neutral",
  className,
  icon: Icon,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
      {children}
    </span>
  );
}
