import { cn } from "@/lib/utils";

/**
 * TPAM wordmark + monogram logo.
 */
export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] shadow-glow-violet">
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden>
          <defs>
            <linearGradient id="tpam-logo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e2e9f2" />
              <stop offset="0.5" stopColor="#a9bccf" />
              <stop offset="1" stopColor="#5b9bd8" />
            </linearGradient>
          </defs>
          <path
            d="M8 9h16M16 9v15"
            stroke="url(#tpam-logo)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="16" cy="24" r="2.6" fill="url(#tpam-logo)" />
        </svg>
      </span>
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span className="text-[0.95rem] font-semibold tracking-tight text-ink">TPAM</span>
          <span className="mt-0.5 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-ink-faint">
            Ownership OS
          </span>
        </span>
      ) : null}
    </span>
  );
}
