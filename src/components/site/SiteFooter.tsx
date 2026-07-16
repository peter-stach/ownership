import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Events", href: "/demo" },
      { label: "Marketplace", href: "/demo" },
      { label: "My tickets", href: "/demo/tickets" },
      { label: "How it works", href: "#how-it-works" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help center", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Security", href: "#security" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/8 pt-16">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-ink-muted">
              Tokenized tickets for the world's biggest events — real assets, real access, real
              value.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-ink">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 py-8 sm:flex-row">
          <p className="text-xs text-ink-faint">
            © {new Date().getFullYear()} TPAM. All rights reserved. Built on blockchain for true
            ownership.
          </p>
          <div className="flex items-center gap-6 text-xs text-ink-faint">
            <Link href="#" className="transition-colors hover:text-ink-muted">Terms</Link>
            <Link href="#" className="transition-colors hover:text-ink-muted">Privacy</Link>
            <Link href="#security" className="transition-colors hover:text-ink-muted">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
