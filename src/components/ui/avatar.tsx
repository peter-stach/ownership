import { cn } from "@/lib/utils";

/**
 * Simple initials avatar with a deterministic gradient tint.
 */
function Avatar({
  name,
  className,
  size = "md",
}: {
  name: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const sizes = {
    sm: "h-7 w-7 text-[0.65rem]",
    md: "h-9 w-9 text-xs",
    lg: "h-11 w-11 text-sm",
  };

  // deterministic hue from name
  const hue = Array.from(name).reduce((a, c) => a + c.charCodeAt(0), 0) % 360;

  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full border border-white/10 font-semibold text-ink",
        sizes[size],
        className,
      )}
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 45% 30% / 0.6), hsl(${(hue + 40) % 360} 40% 20% / 0.6))`,
      }}
      aria-hidden
    >
      {initials}
    </span>
  );
}

export { Avatar };
