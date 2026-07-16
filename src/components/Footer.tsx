import { Logo } from "@/components/ui/Logo";

const columns = [
  {
    title: "Platform",
    links: ["Ownership Engine", "Controlled Resale", "Royalty Engine", "Wallet Layer", "Data Intelligence"],
  },
  {
    title: "Use Cases",
    links: ["Sports Clubs", "Concerts & Festivals", "Premium Hospitality", "Memberships"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Security", "Contact", "Press"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API Reference", "Changelog", "Status", "Privacy"],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 pt-16">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          {/* Brand */}
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-ink-muted">
              <span className="font-medium text-ink">TPAM</span> — Tokenized Premium Access
              Marketplace. Ownership-as-a-Service, built for premium access markets.
            </p>
            <p className="mt-4 text-sm text-ink-faint">
              Ownership Infrastructure for Premium Access.
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-ink">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 py-8 sm:flex-row">
          <p className="text-xs text-ink-faint">
            © {new Date().getFullYear()} TPAM. Ownership-as-a-Service. All figures are illustrative.
          </p>
          <div className="flex items-center gap-6 text-xs text-ink-faint">
            <a href="#" className="transition-colors hover:text-ink-muted">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-ink-muted">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-ink-muted">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
