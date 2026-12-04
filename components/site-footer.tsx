import Link from "next/link";
import { AgenticViewButton } from "@/components/experience-toggle";

const footerLinks = [
  { href: "/company", label: "Company" },
  { href: "/app", label: "Products" },
  { href: "/app/neatve-access-audit", label: "WordPress Plugin" },
  { href: "/dev", label: "Developer Guide" },
  { href: "/archive", label: "Archive" },
  { href: "/libraries", label: "Libraries" },
  { href: "/blogs", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>Neatve</strong>
        <span>Simple software for everyday jobs.</span>
        <a
          className="site-footer-badge"
          href="https://fazier.com/launches/www.neatve.com"
          target="_blank"
          rel="noopener"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=neutral"
            width={120}
            alt="Fazier badge"
          />
        </a>
      </div>
      <nav aria-label="Footer">
        {footerLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
        <AgenticViewButton />
      </nav>
    </footer>
  );
}
