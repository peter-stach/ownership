import { ShieldCheck } from "lucide-react";

export function TopBanner() {
  return (
    <div className="relative z-40 border-b border-white/8 bg-white/[0.02]">
      <div className="container flex items-center justify-center gap-2 py-2 text-center text-xs text-ink-muted">
        <ShieldCheck className="h-3.5 w-3.5 text-brand-emerald" />
        <span className="font-medium text-ink">50,000+</span>
        <span className="uppercase tracking-wide text-ink-faint">tickets secured on blockchain</span>
      </div>
    </div>
  );
}
