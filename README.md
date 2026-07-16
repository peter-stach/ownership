# TPAM — verified tickets for live events

TPAM is a ticket marketplace where every ticket is a unique digital token instead of a
printable PDF. That one change quietly fixes most of what's annoying about buying and
reselling tickets today: fakes, screenshots that get sold twice, and paying way over the
odds to a reseller you have no reason to trust.

This repository is the front end — a marketing site plus a fully clickable demo of the
product. There's no real backend yet. Everything runs on realistic sample data, so you
can walk through the whole thing (buy a ticket, send it to a friend, list it for resale)
and get a feel for how it would actually work.

The events are real Slovak ones — Fortuna Liga and hockey matches, concerts, theatre,
musicals and summer festivals — and all prices are in euros.

## Run it

```bash
npm install
npm run dev
```

Then open:

- http://localhost:3000 — the website
- http://localhost:3000/demo — the app

That's it. No environment variables, no database, nothing else to set up.

## What's in here

There are two halves: the public website and the demo app they lead into.

### The website (`/`)

A single dark landing page that explains the product and shows the marketplace off. From
top to bottom you get:

- a hero with one live event card and a "verified on-chain" badge;
- a strip of real-ish numbers (tickets secured, volume traded, buyer rating, fraud cases);
- **Featured events** and a **live marketplace preview** you can filter by category
  (All, Sports, Concerts, Theatre, Musical, Festivals);
- **Why we're different** and a four-step **How it works**;
- **Why tokenized tickets** — the plain-English case for fraud resistance, clear ownership,
  honest resale and automatic payouts to teams and artists;
- partner logos and a few short testimonials;
- a **Security** section with a live-looking verification feed;
- an **FAQ** accordion, a closing call to action, and the footer.

The top nav links to Events, Marketplace, How it works, Security and FAQ. Every "buy" or
"get started" button drops you into the demo.

### The demo app (`/demo`)

This is the product itself, and every button does something real (in the browser — it all
runs on in-memory state, no reloads). The sidebar has four screens:

**Marketplace** — browse and search events, filter by category, and hit *Buy*. You get a
quick confirmation with the price breakdown, a short "minting" moment, and then the ticket
shows up in your account with its own transaction hash.

**My Tickets** — everything you own, one card each. On every ticket you can:

- open the **Pass** — a QR code that's "ready for the gate";
- **Transfer** it — type in a friend's name or email and send it; the ticket leaves your
  account and the hand-off is logged;
- **Sell** it — pick a resale price and see exactly how the money splits before you commit:
  what you get paid, the organizer's royalty, and the platform fee.

**Sell a Ticket** — the same resale flow from the seller's point of view, with a live
payout calculator as you change the price.

**Activity** — a running history of everything that's happened: purchases, transfers,
listings and verifications, each with a timestamp and hash. Buy or transfer something on
another screen and it appears here straight away.

Little touches are wired up too — toast notifications after each action, counters that
update live, and a running total value of the tickets you hold.

## The lifecycle of a ticket

The whole idea fits in one line:

```
buy  →  it's provably yours  →  transfer it OR resell it  →  scanned at the gate
```

Because each ticket is a single token with one owner at a time, it can't be duplicated,
and there's always a clear record of who holds it. When you transfer or sell, ownership
moves in one step and the previous copy is gone.

## Categories and sample events

Five categories, each with real venues and teams:

- **Sports** — Slovan Bratislava vs Spartak Trnava (the derby), Slovan vs Malmö in the
  Champions League, Slovakia vs Sweden, and HC Slovan vs Nitra hockey.
- **Concerts** — Hans Zimmer Live and Elán's farewell tour.
- **Theatre** — Hamlet at the Slovak National Theatre, Romeo and Juliet in Košice.
- **Musical** — Mamma Mia! and The Phantom of the Opera at Nová scéna.
- **Festivals** — Grape Festival and Uprising Festival.

All of this lives in one file, `src/lib/tpamData.ts`, so it's easy to add or edit events.

## About the "blockchain" part

Worth being upfront: there is no real blockchain here. The hashes and block numbers are
generated for the demo. What matters is the idea it's standing in for — a ticket is a
unique token with a single owner, not a file anyone can copy. In the finished product a
buyer would pay in euros with a card and never touch crypto, keys or wallets; the on-chain
record just works quietly in the background.

## How it's built

- **Next.js 14** (App Router) and **TypeScript**
- **Tailwind CSS** for the dark theme and layout
- **Framer Motion** for the animations and page transitions
- **lucide-react** for icons
- a small set of shadcn-style UI pieces (dialogs, tabs, cards) restyled for the dark look
- app state lives in a single React context, `src/components/demo/store.tsx` — that's the
  in-browser "database" that powers buying, transferring, selling and the activity log

No API, no server calls, no auth. It's a prototype you can run and demo in a couple of
minutes.

## Project layout

```
src/
  app/
    page.tsx            the marketing website
    layout.tsx          fonts, metadata, global styles
    demo/
      page.tsx          Marketplace
      tickets/          My Tickets (pass, transfer, sell)
      sell/             Sell a Ticket
      activity/         Activity log
      layout.tsx        sidebar + top bar for the app
  components/
    site/               landing-page sections (Hero, FeaturedEvents, …)
    demo/               app pieces + the in-browser store
    ui/                 buttons, dialogs, cards, tabs, etc.
  lib/
    tpamData.ts         events, copy and all the sample data
    utils.ts            small helpers (currency formatting, class names)
```

## Scripts

```bash
npm run dev        # start the dev server
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
npm run typecheck  # tsc, no output
```

One thing to watch out for: don't run `npm run build` while `npm run dev` is still going.
They share the same `.next` folder, and the dev server can end up serving stale files —
the page loads but comes out unstyled. If that happens, stop everything, delete `.next`,
and start `npm run dev` again.

## What would come next

Real card payments, an actual backend and database, wallet passes that land in Apple/Google
Wallet, and live event data pulled from ticketing partners. For now it's a convincing,
end-to-end prototype of how the real thing would feel.
