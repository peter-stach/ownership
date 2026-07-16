import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names safely, resolving conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number as compact EUR currency (the platform operates in euros). */
export function formatEUR(value: number, opts?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
    ...opts,
  }).format(value);
}

/**
 * Alias kept for existing call sites. The platform is euro-based, so this
 * formats EUR just like {@link formatEUR}.
 */
export const formatUSD = formatEUR;

/** Format a number with thousands separators. */
export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}
