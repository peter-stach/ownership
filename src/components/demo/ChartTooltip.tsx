"use client";

/**
 * Shared Recharts tooltip styled for the dark theme.
 */
export function ChartTooltip({
  active,
  payload,
  label,
  prefix = "",
  suffix = "",
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
  prefix?: string;
  suffix?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-bg-raised/95 px-3 py-2 text-xs shadow-glow backdrop-blur">
      {label ? <p className="mb-1 font-medium text-ink">{label}</p> : null}
      {payload.map((p) => (
        <p key={p.dataKey ?? p.name} className="flex items-center gap-2 text-ink-muted">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color ?? p.fill }} />
          <span>{p.name}:</span>
          <span className="font-mono text-ink">
            {prefix}
            {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
            {suffix}
          </span>
        </p>
      ))}
    </div>
  );
}
