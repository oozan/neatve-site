"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// The same menu on every page.
const navLinks = [
  { href: "/app", label: "Products" },
  { href: "/blogs", label: "Blog" },
  { href: "/company", label: "Company" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="topnav" aria-label="Primary">
      {navLinks.map((link) => {
        const current =
          pathname === link.href
            ? "page"
            : pathname.startsWith(`${link.href}/`)
              ? "true"
              : undefined;

        return (
          <Link key={link.href} href={link.href} aria-current={current}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
