/**
 * Rich mock dataset for the TPAM demo application.
 * All names, prices and hashes are illustrative — no live backend.
 */

import type { LucideIcon } from "lucide-react";
import {
  Armchair,
  Trophy,
  UtensilsCrossed,
  Crown,
} from "lucide-react";

/* --------------------------------- People --------------------------------- */

export const ISSUER = "Riverside Athletic FC";

export type Owner = {
  id: string;
  name: string;
  role: string;
};

export const owners: Owner[] = [
  { id: "club", name: "Riverside Athletic FC", role: "Issuer" },
  { id: "peter", name: "Peter Novák", role: "Season member" },
  { id: "marek", name: "Marek Horák", role: "Fan" },
  { id: "jan", name: "Ján Kováč", role: "Fan" },
  { id: "lucia", name: "Lucia Varga", role: "Current owner" },
  { id: "sofia", name: "Sofia Meyer", role: "VIP guest" },
  { id: "tomas", name: "Tomáš Blažek", role: "Collector" },
];

/* ---------------------------- Executive KPIs ------------------------------ */

export type DemoKPI = {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  spark: number[];
};

export const execKpis: DemoKPI[] = [
  {
    id: "issued",
    label: "Assets Issued",
    value: "184,920",
    delta: "+12.4%",
    trend: "up",
    spark: [40, 44, 48, 52, 58, 63, 71, 84],
  },
  {
    id: "owners",
    label: "Active Owners",
    value: "62,140",
    delta: "+6.8%",
    trend: "up",
    spark: [30, 33, 35, 38, 41, 44, 48, 52],
  },
  {
    id: "resale",
    label: "Resale Volume",
    value: "€6.82M",
    delta: "+8.1%",
    trend: "up",
    spark: [22, 28, 26, 34, 39, 44, 52, 61],
  },
  {
    id: "royalty",
    label: "Royalty Revenue",
    value: "€612,400",
    delta: "+18.9%",
    trend: "up",
    spark: [18, 24, 30, 33, 41, 52, 66, 78],
  },
  {
    id: "attendees",
    label: "Verified Attendees",
    value: "97.3%",
    delta: "+3.2pts",
    trend: "up",
    spark: [88, 90, 91, 92, 93, 95, 96, 97],
  },
];

/* --------------------------------- Charts --------------------------------- */

export const ownershipTransfers = [
  { month: "Jan", transfers: 1240, primary: 820 },
  { month: "Feb", transfers: 1360, primary: 910 },
  { month: "Mar", transfers: 1580, primary: 1020 },
  { month: "Apr", transfers: 1490, primary: 980 },
  { month: "May", transfers: 1870, primary: 1180 },
  { month: "Jun", transfers: 2010, primary: 1240 },
  { month: "Jul", transfers: 2360, primary: 1410 },
  { month: "Aug", transfers: 2540, primary: 1520 },
  { month: "Sep", transfers: 2980, primary: 1680 },
];

export const resaleActivity = [
  { month: "Jan", volume: 320, avgPremium: 15 },
  { month: "Feb", volume: 360, avgPremium: 18 },
  { month: "Mar", volume: 480, avgPremium: 24 },
  { month: "Apr", volume: 445, avgPremium: 21 },
  { month: "May", volume: 610, avgPremium: 31 },
  { month: "Jun", volume: 640, avgPremium: 28 },
  { month: "Jul", volume: 760, avgPremium: 34 },
  { month: "Aug", volume: 820, avgPremium: 33 },
  { month: "Sep", volume: 980, avgPremium: 40 },
];

export const revenueBreakdown = [
  { name: "Primary sales", value: 58, color: "#4f8fd4" },
  { name: "Resale royalties", value: 24, color: "#34c48a" },
  { name: "Platform fees", value: 12, color: "#5bbcd0" },
  { name: "Verification & data", value: 6, color: "#d3a341" },
];

/* --------------------------------- Assets --------------------------------- */

export type OwnershipStep = {
  owner: string;
  role: string;
  date: string;
  price: number | null;
  royalty: number;
  hash: string;
  kind: "issue" | "primary" | "transfer" | "resale";
};

export type Asset = {
  id: string;
  name: string;
  category: "Sports" | "Hospitality" | "Membership";
  ref: string;
  seat: string;
  icon: LucideIcon;
  issuer: string;
  currentOwner: string;
  primaryPrice: number;
  currentValue: number;
  royaltyPct: number;
  verified: boolean;
  transfers: number;
  history: OwnershipStep[];
  gradient: string;
};

export const assets: Asset[] = [
  {
    id: "vip-a12",
    name: "VIP Season Seat",
    category: "Sports",
    ref: "TPAM-8F21",
    seat: "Section A · Seat 12",
    icon: Armchair,
    issuer: ISSUER,
    currentOwner: "Lucia Varga",
    primaryPrice: 180,
    currentValue: 228,
    royaltyPct: 8,
    verified: true,
    transfers: 4,
    gradient: "from-brand-violet/25 via-brand-indigo/15 to-brand-cyan/20",
    history: [
      { owner: ISSUER, role: "Issuer", date: "12 Aug 2025", price: null, royalty: 0, hash: "0x8f21a4", kind: "issue" },
      { owner: "Peter Novák", role: "Season member", date: "14 Aug 2025", price: 180, royalty: 0, hash: "0x1c93de", kind: "primary" },
      { owner: "Marek Horák", role: "Fan", date: "02 Sep 2025", price: 205, royalty: 16.4, hash: "0x77b0a1", kind: "resale" },
      { owner: "Ján Kováč", role: "Fan", date: "12 Sep 2025", price: 216, royalty: 17.28, hash: "0x3a7be5", kind: "resale" },
      { owner: "Lucia Varga", role: "Current owner", date: "18 Sep 2025", price: 228, royalty: 18.24, hash: "0x9fc210", kind: "resale" },
    ],
  },
  {
    id: "ucl-ticket",
    name: "Champions League Ticket",
    category: "Sports",
    ref: "TPAM-5D07",
    seat: "Block N · Row 8 · Seat 21",
    icon: Trophy,
    issuer: ISSUER,
    currentOwner: "Sofia Meyer",
    primaryPrice: 140,
    currentValue: 310,
    royaltyPct: 10,
    verified: true,
    transfers: 3,
    gradient: "from-brand-amber/20 via-brand-violet/12 to-brand-indigo/18",
    history: [
      { owner: ISSUER, role: "Issuer", date: "20 Aug 2025", price: null, royalty: 0, hash: "0x5d0742", kind: "issue" },
      { owner: "Tomáš Blažek", role: "Collector", date: "22 Aug 2025", price: 140, royalty: 0, hash: "0xa1904c", kind: "primary" },
      { owner: "Marek Horák", role: "Fan", date: "01 Sep 2025", price: 265, royalty: 26.5, hash: "0x4419fe", kind: "resale" },
      { owner: "Sofia Meyer", role: "VIP guest", date: "09 Sep 2025", price: 310, royalty: 31.0, hash: "0x2ea6e0", kind: "resale" },
    ],
  },
  {
    id: "michelin",
    name: "Michelin Reservation",
    category: "Hospitality",
    ref: "TPAM-3B55",
    seat: "Chef's Table · 2 guests · 20:00",
    icon: UtensilsCrossed,
    issuer: "Maison Lumière",
    currentOwner: "Sofia Meyer",
    primaryPrice: 120,
    currentValue: 260,
    royaltyPct: 12,
    verified: true,
    transfers: 2,
    gradient: "from-brand-emerald/18 via-brand-cyan/12 to-brand-indigo/16",
    history: [
      { owner: "Maison Lumière", role: "Issuer", date: "05 Sep 2025", price: null, royalty: 0, hash: "0x3b5590", kind: "issue" },
      { owner: "Peter Novák", role: "Guest", date: "06 Sep 2025", price: 120, royalty: 0, hash: "0x77ce12", kind: "primary" },
      { owner: "Sofia Meyer", role: "VIP guest", date: "14 Sep 2025", price: 260, royalty: 31.2, hash: "0x5c9fd6", kind: "resale" },
    ],
  },
  {
    id: "membership",
    name: "Premium Membership",
    category: "Membership",
    ref: "TPAM-9A18",
    seat: "Annual · Tier Black",
    icon: Crown,
    issuer: "Vertex Club",
    currentOwner: "Tomáš Blažek",
    primaryPrice: 900,
    currentValue: 1150,
    royaltyPct: 6,
    verified: true,
    transfers: 1,
    gradient: "from-brand-indigo/20 via-brand-violet/12 to-brand-cyan/16",
    history: [
      { owner: "Vertex Club", role: "Issuer", date: "01 Jul 2025", price: null, royalty: 0, hash: "0x9a1877", kind: "issue" },
      { owner: "Tomáš Blažek", role: "Collector", date: "03 Jul 2025", price: 900, royalty: 0, hash: "0xbf2049", kind: "primary" },
    ],
  },
];

/* ------------------------------- Analytics -------------------------------- */

export const attendeeTracking = [
  { section: "VIP Box", verified: 96, unverified: 4 },
  { section: "Section A", verified: 92, unverified: 8 },
  { section: "Section B", verified: 84, unverified: 16 },
  { section: "Section C", verified: 74, unverified: 26 },
  { section: "Terrace", verified: 88, unverified: 12 },
];

export const secondaryPremium = [
  { month: "Apr", premium: 21 },
  { month: "May", premium: 31 },
  { month: "Jun", premium: 28 },
  { month: "Jul", premium: 34 },
  { month: "Aug", premium: 33 },
  { month: "Sep", premium: 40 },
];

export type ScalperRow = {
  actor: string;
  signals: string;
  flagged: number;
  risk: "High" | "Elevated" | "Watch";
};

export const scalperRows: ScalperRow[] = [
  { actor: "acct · rt_88421", signals: "Bulk buy + instant relist", flagged: 128, risk: "High" },
  { actor: "wallet · 0x9f…c21", signals: "Price gouging pattern", flagged: 74, risk: "High" },
  { actor: "acct · rt_50913", signals: "Rapid transfer chain", flagged: 41, risk: "Elevated" },
  { actor: "wallet · 0x3a…7be", signals: "Multi-account overlap", flagged: 33, risk: "Elevated" },
  { actor: "acct · rt_12007", signals: "Above-cap attempts", flagged: 12, risk: "Watch" },
];

export const noShowAnalysis = [
  { section: "VIP Box", risk: 2.1 },
  { section: "Section A", risk: 3.4 },
  { section: "Section B", risk: 5.2 },
  { section: "Section C", risk: 7.8 },
  { section: "Terrace", risk: 4.6 },
];

export type ValuableCustomer = {
  name: string;
  segment: string;
  lifetime: string;
  events: number;
  score: number;
};

export const valuableCustomers: ValuableCustomer[] = [
  { name: "A. Novak Holdings", segment: "Corporate", lifetime: "€214,800", events: 42, score: 98 },
  { name: "Sofia Meyer", segment: "Season VIP", lifetime: "€96,300", events: 31, score: 94 },
  { name: "Meridian Group", segment: "Hospitality", lifetime: "€88,100", events: 27, score: 91 },
  { name: "Tomáš Blažek", segment: "Collector", lifetime: "€61,750", events: 24, score: 88 },
  { name: "Orbit Sponsors", segment: "Sponsor", lifetime: "€54,200", events: 19, score: 85 },
];

/* ------------------------------- Audit Trail ------------------------------ */

export type AuditEvent = {
  id: string;
  type: "Issued" | "Primary Sale" | "Transfer" | "Resale" | "Check-in";
  asset: string;
  from: string;
  to: string;
  hash: string;
  block: number;
  timestamp: string;
};

export const auditEvents: AuditEvent[] = [
  { id: "e5", type: "Check-in", asset: "VIP Season Seat · A12", from: "Gate 4 · NFC", to: "Lucia Varga", hash: "0x9fc210a4c7", block: 1_284_512, timestamp: "21 Sep 2025 · 19:52" },
  { id: "e4", type: "Resale", asset: "VIP Season Seat · A12", from: "Ján Kováč", to: "Lucia Varga", hash: "0x9fc210b118", block: 1_284_020, timestamp: "18 Sep 2025 · 20:31" },
  { id: "e3", type: "Resale", asset: "Champions League Ticket", from: "Marek Horák", to: "Sofia Meyer", hash: "0x2ea6e0f5d1", block: 1_281_774, timestamp: "09 Sep 2025 · 11:07" },
  { id: "e2", type: "Transfer", asset: "VIP Season Seat · A12", from: "Peter Novák", to: "Marek Horák", hash: "0x77b0a13c90", block: 1_280_331, timestamp: "02 Sep 2025 · 09:14" },
  { id: "e1", type: "Issued", asset: "VIP Season Seat · A12", from: "—", to: "Riverside Athletic FC", hash: "0x8f21a4e772", block: 1_275_640, timestamp: "12 Aug 2025 · 09:14" },
];

/* ----------------------------- Hero flow cast ----------------------------- */

export const heroFlow = ["Riverside FC", "Peter", "Marek", "Ján", "Lucia"];
