/**
 * Shared TPAM dataset — a consumer marketplace for verified, tokenized tickets.
 * English content modeled on the product MVP. All figures illustrative.
 */

import type { LucideIcon } from "lucide-react";
import {
  PhoneCall,
  Ticket,
  Repeat,
  Zap,
  Search,
  ShieldCheck,
  Wallet,
  RefreshCcw,
  ShieldAlert,
  Lock,
  ArrowLeftRight,
  Coins,
} from "lucide-react";

export type Category = "Sports" | "Concerts" | "Theatre" | "Musical" | "Festivals";

export type TpamEvent = {
  id: string;
  title: string;
  category: Category;
  league: string;
  date: string;
  shortDate: string;
  venue: string;
  city: string;
  priceFrom: number;
  tag?: "Selling fast" | "Popular" | "Featured";
  listings: number;
  gradient: string;
  ring: string;
};

export const events: TpamEvent[] = [
  {
    id: "slovan-trnava",
    title: "Slovan Bratislava — Spartak Trnava",
    category: "Sports",
    league: "Fortuna Liga",
    date: "23 Aug · 19:00",
    shortDate: "23 Aug",
    venue: "Tehelné pole",
    city: "Bratislava",
    priceFrom: 25,
    tag: "Selling fast",
    listings: 64,
    gradient: "from-sky-500/25 via-brand-indigo/15 to-slate-700/20",
    ring: "ring-sky-400/30",
  },
  {
    id: "slovan-malmo",
    title: "Slovan Bratislava — Malmö FF",
    category: "Sports",
    league: "Champions League",
    date: "5 Aug · 20:00",
    shortDate: "5 Aug",
    venue: "Tehelné pole",
    city: "Bratislava",
    priceFrom: 39,
    tag: "Popular",
    listings: 51,
    gradient: "from-brand-cyan/22 via-brand-indigo/14 to-slate-800/20",
    ring: "ring-brand-cyan/30",
  },
  {
    id: "svk-swe",
    title: "Slovakia — Sweden",
    category: "Sports",
    league: "UEFA Nations League",
    date: "8 Sep · 20:45",
    shortDate: "8 Sep",
    venue: "Tehelné pole",
    city: "Bratislava",
    priceFrom: 29,
    tag: "Featured",
    listings: 40,
    gradient: "from-red-500/20 via-brand-indigo/14 to-slate-800/20",
    ring: "ring-red-400/30",
  },
  {
    id: "slovan-nitra",
    title: "HC Slovan Bratislava — HK Nitra",
    category: "Sports",
    league: "Tipos extraliga",
    date: "19 Sep · 18:00",
    shortDate: "19 Sep",
    venue: "Ondrej Nepela Arena",
    city: "Bratislava",
    priceFrom: 19,
    tag: "Popular",
    listings: 47,
    gradient: "from-sky-400/22 via-brand-cyan/12 to-slate-800/20",
    ring: "ring-sky-400/30",
  },
  {
    id: "zilina-dac",
    title: "MŠK Žilina — DAC Dunajská Streda",
    category: "Sports",
    league: "Fortuna Liga",
    date: "30 Aug · 17:30",
    shortDate: "30 Aug",
    venue: "Štadión pod Dubňom",
    city: "Žilina",
    priceFrom: 15,
    listings: 33,
    gradient: "from-emerald-500/20 via-brand-cyan/12 to-slate-800/20",
    ring: "ring-emerald-400/30",
  },
  {
    id: "hans-zimmer",
    title: "Hans Zimmer Live",
    category: "Concerts",
    league: "Concert",
    date: "14 Nov · 20:00",
    shortDate: "14 Nov",
    venue: "Ondrej Nepela Arena",
    city: "Bratislava",
    priceFrom: 55,
    tag: "Popular",
    listings: 72,
    gradient: "from-brand-violet/22 via-brand-indigo/14 to-slate-800/20",
    ring: "ring-brand-violet/30",
  },
  {
    id: "elan",
    title: "Elán — Farewell Tour",
    category: "Concerts",
    league: "Concert",
    date: "12 Sep · 20:00",
    shortDate: "12 Sep",
    venue: "Tehelné pole",
    city: "Bratislava",
    priceFrom: 35,
    tag: "Selling fast",
    listings: 90,
    gradient: "from-fuchsia-500/22 via-brand-violet/14 to-brand-indigo/18",
    ring: "ring-fuchsia-400/30",
  },
  {
    id: "hamlet",
    title: "Hamlet",
    category: "Theatre",
    league: "SND",
    date: "26 Sep · 19:00",
    shortDate: "26 Sep",
    venue: "Nová budova SND",
    city: "Bratislava",
    priceFrom: 18,
    tag: "Popular",
    listings: 21,
    gradient: "from-brand-amber/20 via-orange-500/12 to-slate-800/20",
    ring: "ring-brand-amber/30",
  },
  {
    id: "romeo-juliet",
    title: "Romeo and Juliet",
    category: "Theatre",
    league: "ŠD Košice",
    date: "3 Oct · 18:30",
    shortDate: "3 Oct",
    venue: "Štátne divadlo Košice",
    city: "Košice",
    priceFrom: 14,
    listings: 18,
    gradient: "from-rose-500/20 via-brand-amber/12 to-slate-800/20",
    ring: "ring-rose-400/30",
  },
  {
    id: "mamma-mia",
    title: "Mamma Mia!",
    category: "Musical",
    league: "Nová scéna",
    date: "10 Oct · 19:00",
    shortDate: "10 Oct",
    venue: "Nová scéna",
    city: "Bratislava",
    priceFrom: 29,
    tag: "Featured",
    listings: 58,
    gradient: "from-brand-amber/22 via-fuchsia-500/12 to-brand-indigo/16",
    ring: "ring-brand-amber/30",
  },
  {
    id: "phantom",
    title: "The Phantom of the Opera",
    category: "Musical",
    league: "Nová scéna",
    date: "18 Oct · 19:00",
    shortDate: "18 Oct",
    venue: "Nová scéna",
    city: "Bratislava",
    priceFrom: 32,
    tag: "Selling fast",
    listings: 44,
    gradient: "from-brand-violet/22 via-fuchsia-500/12 to-brand-indigo/16",
    ring: "ring-brand-violet/30",
  },
  {
    id: "grape",
    title: "Grape Festival 2026",
    category: "Festivals",
    league: "Festival",
    date: "14 Aug · 14:00",
    shortDate: "14 Aug",
    venue: "Letisko Piešťany",
    city: "Piešťany",
    priceFrom: 69,
    tag: "Popular",
    listings: 120,
    gradient: "from-emerald-500/20 via-brand-cyan/12 to-brand-indigo/16",
    ring: "ring-emerald-400/30",
  },
  {
    id: "uprising",
    title: "Uprising Festival 2026",
    category: "Festivals",
    league: "Festival",
    date: "22 Aug · 12:00",
    shortDate: "22 Aug",
    venue: "Zlaté piesky",
    city: "Bratislava",
    priceFrom: 59,
    tag: "Selling fast",
    listings: 96,
    gradient: "from-brand-cyan/22 via-emerald-500/12 to-slate-800/20",
    ring: "ring-brand-cyan/30",
  },
];

export const categories: (Category | "All")[] = [
  "All",
  "Sports",
  "Concerts",
  "Theatre",
  "Musical",
  "Festivals",
];

/* --------------------------------- Trust ---------------------------------- */

export const heroTrust = [
  "Buyer protection included",
  "Instant, verified delivery",
  "Verified on blockchain",
];

export const stats = [
  { value: "24K+", label: "Tickets secured on-chain" },
  { value: "€3.4M+", label: "Traded on the platform" },
  { value: "4.9/5", label: "Average buyer rating" },
  { value: "0", label: "Confirmed fraud cases" },
];

/* ------------------------------ Why different ----------------------------- */

export type Feature = {
  n: string;
  icon: LucideIcon;
  title: string;
  body: string;
};

export const whyDifferent: Feature[] = [
  {
    n: "01",
    icon: PhoneCall,
    title: "We call the venue, not a reseller",
    body: "Every listing traces back to the league, team or promoter we verified the allocation with directly.",
  },
  {
    n: "02",
    icon: Ticket,
    title: "One seat, one token",
    body: "A ticket can't be screenshotted or sold twice — ownership lives on-chain, not in a PDF.",
  },
  {
    n: "03",
    icon: Repeat,
    title: "Resell it yourself, no approvals",
    body: "Plans changed? Relist your ticket in a couple of clicks — no waiting on support.",
  },
  {
    n: "04",
    icon: Zap,
    title: "Buy in well under a minute",
    body: "Pick your seat, pay, and the ticket lands in your wallet instantly — no confirmation email to wait for.",
  },
];

/* ------------------------------ How it works ------------------------------ */

export const steps: Feature[] = [
  {
    n: "01",
    icon: Search,
    title: "Browse & discover",
    body: "Search verified events from official leagues, venues and promoters.",
  },
  {
    n: "02",
    icon: Ticket,
    title: "Buy & mint",
    body: "Pay securely and your purchase is instantly issued as a unique token — no PDF, no duplicate risk.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Own & verify",
    body: "Your token stays in your account as cryptographic proof of ownership, verifiable in seconds.",
  },
  {
    n: "04",
    icon: RefreshCcw,
    title: "Use, sell or trade",
    body: "Attend, send it to a friend, or relist it on the open marketplace — anytime, at a fair price.",
  },
];

/* ---------------------------- Why tokenized ------------------------------- */

export const security: Feature[] = [
  {
    n: "01",
    icon: ShieldAlert,
    title: "Fraud-resistant",
    body: "Each ticket is a unique cryptographic token verified on-chain, eliminating fakes and duplicate sales.",
  },
  {
    n: "02",
    icon: Lock,
    title: "Immutable ownership",
    body: "Every transfer is permanently recorded, so there's always one clear record of who owns what.",
  },
  {
    n: "03",
    icon: ArrowLeftRight,
    title: "Transparent resale",
    body: "Trade peer-to-peer with real-time price visibility — no hidden reseller markups on third-party sites.",
  },
  {
    n: "04",
    icon: Coins,
    title: "Smart-contract rewards",
    body: "Teams, artists and venues automatically earn a share of every resale, aligning the whole ecosystem.",
  },
];

/* ------------------------------ Wallet layer ------------------------------ */

export const walletFeatures = [
  { icon: Wallet, title: "Apple & Google Wallet", body: "Your pass, ready in the wallet you already use." },
  { icon: ShieldCheck, title: "Verified at the gate", body: "Token-gated QR / NFC check-in in under a second." },
  { icon: Zap, title: "Instant transfers", body: "Send or resell to a real person in a couple of taps." },
];

/* ----------------------------- Testimonials ------------------------------- */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "I sold my spare Slovan – Trnava derby tickets in minutes — no reseller fees, no sketchy messages. Buyers trusted the listing instantly because it was verified on-chain.",
    name: "Marek H.",
    role: "Slovan season ticket holder",
  },
  {
    quote:
      "Finally a platform where I know my ticket is real before I even arrive. At Ondrej Nepela Arena the QR code was verified instantly — no stress at the gate.",
    name: "Lucia V.",
    role: "Regular concertgoer",
  },
  {
    quote:
      "I listed my spare Pohoda passes, got paid the same day, and the tickets transferred instantly. This is how selling tickets should have always worked.",
    name: "Tomáš B.",
    role: "Verified seller",
  },
];

export const partners = ["Fortuna Liga", "Tipos extraliga", "SND Bratislava", "Pohoda", "Predpredaj.sk"];

/* --------------------------- Blockchain feed ------------------------------ */

export type ChainEvent = {
  hash: string;
  status: "VERIFIED";
  detail: string;
  state: "CONFIRMED" | "MINTED";
};

export const chainFeed: ChainEvent[] = [
  { hash: "0x8f2a…c91e", status: "VERIFIED", detail: "Block #482913", state: "CONFIRMED" },
  { hash: "0x3d7b…44af", status: "VERIFIED", detail: "Ticket #TPAM-5107", state: "MINTED" },
  { hash: "0xa61c…9be2", status: "VERIFIED", detail: "Block #482914", state: "CONFIRMED" },
  { hash: "0x5e04…21bd", status: "VERIFIED", detail: "Ticket #TPAM-5108", state: "MINTED" },
  { hash: "0xc7f9…88a1", status: "VERIFIED", detail: "Block #482915", state: "CONFIRMED" },
];

export const securityBadges = ["End-to-end encrypted", "Instant verification", "Unforgeable records"];

/* --------------------------------- FAQ ------------------------------------ */

export const faqs = [
  {
    q: "How is a TPAM ticket different from a regular e-ticket?",
    a: "A regular e-ticket is a barcode in a PDF — anyone can screenshot it and sell it twice. A TPAM ticket is a unique token verified on-chain, so it can't be faked or duplicated, and ownership is provable at any moment.",
  },
  {
    q: "What happens if the event is cancelled?",
    a: "If an event is cancelled, your ticket is automatically flagged and you're refunded to your original payment method. Because ownership is recorded on-chain, there's no dispute about who held the ticket.",
  },
  {
    q: "Can I sell my ticket if I can't attend?",
    a: "Yes. Relist it on the marketplace in a couple of clicks. The transfer is instant and verified, and you get paid quickly — no waiting on approvals and no reseller middlemen.",
  },
  {
    q: "Are there any hidden fees?",
    a: "No. You see the full price before you pay, including any platform fee. Buyer protection is included at no extra cost, and there are no surprise charges at checkout.",
  },
  {
    q: "Is my payment data safe?",
    a: "Yes. Payments are processed by PCI-compliant providers and we never store your card details. The blockchain layer only records ownership — never your payment information.",
  },
  {
    q: "Do I need to understand crypto or blockchain to use TPAM?",
    a: "Not at all. You pay in your local currency with a card, and your ticket appears in your wallet. The blockchain works quietly in the background — you never touch crypto, keys or tokens.",
  },
];
