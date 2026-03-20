import Link from "next/link";

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const connectLinks = [
  { label: "Email", href: "mailto:shreyalkhaniya97@gmail.com" },
  {
    label: "GitHub (Shreyal)",
    href: "https://github.com/shreyalkhaniya97",
    external: true,
  },
  {
    label: "GitHub (Hardik)",
    href: "https://github.com/hardikparashar",
    external: true,
  },
  {
    label: "LinkedIn (Shreyal)",
    href: "https://www.linkedin.com/in/shreyalkhaniya97",
    external: true,
  },
  {
    label: "LinkedIn (Hardik)",
    href: "https://www.linkedin.com/in/hardikparashar",
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight text-white"
            >
              psyite.dev
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-secondary">
              Crafting premium digital experiences with precision, performance,
              and purpose.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-widest text-muted">
              Pages
            </h3>
            <ul className="space-y-3">
              {pageLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-secondary transition-colors duration-200 hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-widest text-muted">
              Connect
            </h3>
            <ul className="space-y-3">
              {connectLinks.map(({ label, href, external }) => (
                <li key={href}>
                  {external ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-secondary transition-colors duration-200 hover:text-white"
                    >
                      {label}
                    </a>
                  ) : (
                    <Link
                      href={href}
                      className="text-sm text-secondary transition-colors duration-200 hover:text-white"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-secondary sm:flex-row">
          <p>&copy; 2024 psyite.dev. All rights reserved.</p>
          <Link
            href="/privacy"
            className="transition-colors duration-200 hover:text-white"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
