/**
 * Central mock dataset for the TPAM landing page.
 * All figures are realistic-looking placeholders — no live backend.
 */

export type KPI = {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
  hint: string;
};

export const kpis: KPI[] = [
  {
    id: "issued",
    label: "Total issued assets",
    value: "184,920",
    delta: "+12.4%",
    trend: "up",
    hint: "Access tokens minted across all issuers",
  },
  {
    id: "resale",
    label: "Resale volume",
    value: "€6.82M",
    delta: "+8.1%",
    trend: "up",
    hint: "Controlled secondary market throughput (90d)",
  },
  {
    id: "royalty",
    label: "Royalty revenue",
    value: "€612,400",
    delta: "+18.9%",
    trend: "up",
    hint: "Automatic organizer share on resales",
  },
  {
    id: "attendees",
    label: "Verified attendees",
    value: "97.3%",
    delta: "+3.2pts",
    trend: "up",
    hint: "Token-gated check-ins vs issued",
  },
  {
    id: "noshow",
    label: "No-show risk",
    value: "4.6%",
    delta: "-1.1pts",
    trend: "down",
    hint: "Predicted empty premium seats",
  },
  {
    id: "premium",
    label: "Avg. secondary premium",
    value: "+27%",
    delta: "+2.4pts",
    trend: "up",
    hint: "Market willingness-to-pay over face value",
  },
];

/** Resale price vs primary price over the last months. */
export const resaleVsPrimary = [
  { month: "Jan", primary: 120, resale: 138 },
  { month: "Feb", primary: 120, resale: 142 },
  { month: "Mar", primary: 135, resale: 171 },
  { month: "Apr", primary: 135, resale: 165 },
  { month: "May", primary: 150, resale: 205 },
  { month: "Jun", primary: 150, resale: 198 },
  { month: "Jul", primary: 165, resale: 232 },
  { month: "Aug", primary: 165, resale: 224 },
  { month: "Sep", primary: 180, resale: 268 },
];

/** Royalty revenue accrual by month. */
export const royaltyByMonth = [
  { month: "Apr", royalty: 38 },
  { month: "May", royalty: 52 },
  { month: "Jun", royalty: 61 },
  { month: "Jul", royalty: 74 },
  { month: "Aug", royalty: 88 },
  { month: "Sep", royalty: 112 },
];

/** Attendance heatmap — rows are sections, cols are matchdays. Values 0-100. */
export const attendanceHeatmap: { section: string; values: number[] }[] = [
  { section: "VIP Box", values: [96, 92, 99, 88, 95, 100, 91, 97] },
  { section: "Section A", values: [82, 88, 91, 79, 85, 94, 76, 89] },
  { section: "Section B", values: [74, 69, 81, 66, 72, 85, 63, 77] },
  { section: "Section C", values: [61, 58, 66, 52, 60, 71, 49, 64] },
  { section: "Terrace", values: [88, 91, 84, 90, 79, 88, 82, 86] },
];

export const heatmapDays = ["MD1", "MD2", "MD3", "MD4", "MD5", "MD6", "MD7", "MD8"];

/** Top VIP buyers table. */
export type VipBuyer = {
  name: string;
  segment: string;
  lifetime: string;
  events: number;
  score: number;
};

export const topVipBuyers: VipBuyer[] = [
  { name: "A. Novak Holdings", segment: "Corporate", lifetime: "€214,800", events: 42, score: 98 },
  { name: "L. Fernández", segment: "Season VIP", lifetime: "€96,300", events: 31, score: 94 },
  { name: "Meridian Group", segment: "Hospitality", lifetime: "€88,100", events: 27, score: 91 },
  { name: "K. Andersson", segment: "Collector", lifetime: "€61,750", events: 24, score: 88 },
  { name: "Orbit Sponsors", segment: "Sponsor", lifetime: "€54,200", events: 19, score: 85 },
];

/** Scalper detection table. */
export type ScalperFlag = {
  actor: string;
  signals: string;
  volume: number;
  risk: "High" | "Elevated" | "Watch";
};

export const scalperFlags: ScalperFlag[] = [
  { actor: "wallet · 0x9f…c21", signals: "Bulk buy + instant relist", volume: 128, risk: "High" },
  { actor: "acct · rt_88421", signals: "Price gouging pattern", volume: 74, risk: "High" },
  { actor: "acct · rt_50913", signals: "Rapid transfer chain", volume: 41, risk: "Elevated" },
  { actor: "wallet · 0x3a…7be", signals: "Multi-account overlap", volume: 33, risk: "Elevated" },
  { actor: "acct · rt_12007", signals: "Above-cap attempts", volume: 12, risk: "Watch" },
];

/** Ownership lifecycle timeline for the hero token. */
export type OwnershipEvent = {
  id: string;
  label: string;
  actor: string;
  timestamp: string;
  kind: "issue" | "purchase" | "transfer" | "resale" | "checkin";
  amount?: string;
};

export const ownershipTimeline: OwnershipEvent[] = [
  {
    id: "1",
    label: "Asset issued",
    actor: "Riverside Athletic FC",
    timestamp: "12 Aug · 09:14",
    kind: "issue",
  },
  {
    id: "2",
    label: "Primary purchase",
    actor: "M. Halloran",
    timestamp: "14 Aug · 18:42",
    kind: "purchase",
    amount: "€180",
  },
  {
    id: "3",
    label: "Verified transfer",
    actor: "→ J. Weber",
    timestamp: "02 Sep · 11:07",
    kind: "transfer",
  },
  {
    id: "4",
    label: "Controlled resale",
    actor: "→ S. Costa",
    timestamp: "18 Sep · 20:31",
    kind: "resale",
    amount: "€228",
  },
  {
    id: "5",
    label: "Token-gated check-in",
    actor: "Gate 4 · NFC",
    timestamp: "21 Sep · 19:52",
    kind: "checkin",
  },
];

/** Comparison matrix rows. */
export type ComparisonRow = {
  feature: string;
  traditional: boolean | "partial";
  secondary: boolean | "partial";
  tpam: boolean;
};

export const comparisonRows: ComparisonRow[] = [
  { feature: "Primary ticket sale", traditional: true, secondary: false, tpam: true },
  { feature: "Verified resale", traditional: false, secondary: "partial", tpam: true },
  { feature: "Organizer resale royalty", traditional: false, secondary: false, tpam: true },
  { feature: "Max resale price control", traditional: false, secondary: false, tpam: true },
  { feature: "Ownership history", traditional: false, secondary: false, tpam: true },
  { feature: "Real attendee tracking", traditional: "partial", secondary: false, tpam: true },
  { feature: "Anti-scalping intelligence", traditional: false, secondary: false, tpam: true },
  { feature: "Post-event collectible", traditional: false, secondary: false, tpam: true },
  { feature: "Wallet notifications", traditional: "partial", secondary: false, tpam: true },
  { feature: "B2B analytics", traditional: false, secondary: "partial", tpam: true },
];

/** FAQ entries. */
export const faqs: { q: string; a: string }[] = [
  {
    q: "Is this a crypto product?",
    a: "No. TPAM is an ownership infrastructure for premium access. The blockchain layer is an implementation detail used to anchor ownership events. Users interact with a familiar web and mobile experience — email login, card payments, wallet passes.",
  },
  {
    q: "Do users need a wallet?",
    a: "No. Users pay in euros and receive access in Apple Wallet or Google Wallet. TPAM handles the ownership infrastructure in the background, so fans never manage keys, seed phrases or tokens.",
  },
  {
    q: "Why not just use a database?",
    a: "A database works inside one company. TPAM anchors ownership events on a neutral, tamper-resistant ledger so resale rules, royalties and history remain verifiable across organizers, marketplaces and partners — without any single party being able to rewrite the record.",
  },
  {
    q: "Can organizers control resale prices?",
    a: "Yes. Organizers configure resale rules per asset class: maximum price caps, transfer windows, allow-lists and royalty percentages. Rules are enforced automatically at every transfer.",
  },
  {
    q: "How does TPAM prevent fake tickets?",
    a: "Every access right is a unique, verifiable asset with a single current owner. There are no shareable PDFs to duplicate. Check-in validates ownership at the gate through QR or NFC, eliminating counterfeits and screenshots.",
  },
  {
    q: "How do clubs earn on resale?",
    a: "The royalty engine automatically routes a configurable percentage of every secondary sale back to the organizer, with a transparent audit trail — turning a previously invisible market into recurring revenue.",
  },
  {
    q: "Can this integrate with existing ticketing systems?",
    a: "Yes. TPAM is designed as an ownership layer that sits alongside primary ticketing via APIs and webhooks. Organizers can issue tokenized access for select inventory without replacing their current stack.",
  },
  {
    q: "What is the first target market?",
    a: "Sports clubs, venues and event organizers — VIP seating, season tickets, derby and European fixtures, concerts, festivals and premium hospitality.",
  },
  {
    q: "Are investments or real estate part of the first version?",
    a: "No. Investment products and regulated assets are explicitly out of scope for the initial product. TPAM focuses on premium access rights and expands into other ownership classes only when legally ready.",
  },
];
