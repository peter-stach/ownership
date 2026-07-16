"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Store,
  Ticket,
  Tag,
  Activity,
  Menu,
  X,
  Search,
  HelpCircle,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/avatar";
import { TicketsProvider } from "@/components/demo/store";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Marketplace", href: "/demo", icon: Store },
  { label: "My Tickets", href: "/demo/tickets", icon: Ticket },
  { label: "Sell a Ticket", href: "/demo/sell", icon: Tag },
  { label: "Activity", href: "/demo/activity", icon: Activity },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {nav.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active ? "text-ink" : "text-ink-muted hover:text-ink",
            )}
          >
            {active ? (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 -z-10 rounded-xl border border-white/10 bg-white/[0.06]"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            ) : null}
            <item.icon
              className={cn(
                "h-[18px] w-[18px] shrink-0 transition-colors",
                active ? "text-brand-violet" : "text-ink-faint group-hover:text-ink-muted",
              )}
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarInner() {
  return (
    <>
      <div className="flex items-center justify-between px-2">
        <Link href="/demo" aria-label="TPAM console">
          <Logo />
        </Link>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[0.6rem] font-medium uppercase tracking-wider text-ink-faint">
          Demo
        </span>
      </div>

      <div className="mt-7 px-1">
        <p className="px-3 pb-2 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-ink-faint">
          Console
        </p>
        <NavLinks />
      </div>

      {/* Workspace card */}
      <div className="mt-auto">
        <div className="glass rounded-2xl p-4">
          <div className="flex items-center gap-2.5">
            <Avatar name="Alex Rivera" size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">Alex Rivera</p>
              <p className="text-[0.68rem] text-ink-faint">Verified buyer</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[0.68rem] text-brand-emerald">
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-brand-emerald" />
            Buyer protection active
          </div>
        </div>
        <Link
          href="/"
          className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-ink-faint transition-colors hover:text-ink-muted"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back to website
        </Link>
      </div>
    </>
  );
}

export function DemoShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <TicketsProvider>
      <div className="relative min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-white/8 bg-bg-soft/60 px-4 py-6 backdrop-blur-xl lg:flex">
        <SidebarInner />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 40 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-bg-soft px-4 py-6 lg:hidden"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute right-4 top-6 grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-ink-muted"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
              <SidebarInner />
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      {/* Main column */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-white/8 bg-bg/70 px-4 backdrop-blur-xl sm:px-6">
          <button
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-ink lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex flex-1 items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-ink-faint sm:flex sm:w-72">
              <Search className="h-4 w-4" />
              <span className="text-ink-faint">Search events, artists, teams…</span>
              <kbd className="ml-auto rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[0.62rem] text-ink-faint">
                ⌘K
              </kbd>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-brand-emerald/25 bg-brand-emerald/10 px-2.5 py-1 text-[0.7rem] font-medium text-brand-emerald sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5" />
              Live demo data
            </span>
            <button className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-ink-muted transition-colors hover:text-ink">
              <HelpCircle className="h-[18px] w-[18px]" />
            </button>
            <Avatar name="Alex Rivera" size="md" />
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
      </div>
    </TicketsProvider>
  );
}
