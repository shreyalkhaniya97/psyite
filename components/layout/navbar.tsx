"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/layout/mobile-nav";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5">
      <div className="bg-black/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-white transition-opacity hover:opacity-80"
          >
            psyite.dev
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map(({ label, href }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={[
                      "relative px-3 py-2 text-sm transition-colors duration-200",
                      isActive
                        ? "text-white"
                        : "text-secondary hover:text-white",
                    ].join(" ")}
                  >
                    {label}
                    <span
                      className={[
                        "absolute inset-x-3 -bottom-0.5 h-px bg-white transition-transform duration-200 origin-left",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      ].join(" ")}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right side: CTA + mobile hamburger */}
          <div className="flex items-center gap-4">
            <Button href="/contact" size="sm" className="hidden md:inline-flex">
              Start a Project
            </Button>
            <MobileNav items={navItems} />
          </div>
        </nav>
      </div>
    </header>
  );
}
