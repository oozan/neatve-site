import Image from "next/image";
import Link from "next/link";
import { ExperienceToggle } from "@/components/experience-toggle";
import { Mascot } from "@/components/mascot";
import { ThemeToggle } from "@/components/theme-toggle";

type SiteHeaderLink = {
  href: string;
  label: string;
};

type SiteHeaderProps = {
  tag: string;
  navLinks: SiteHeaderLink[];
};

export function SiteHeader({ tag, navLinks }: SiteHeaderProps) {
  return (
    <div className="topbar-shell">
      <header className="topbar">
        <Link href="/" className="brand-lockup">
          <Image
            src="/brand/neatve-mark.png"
            alt="Neatve"
            width={42}
            height={42}
            className="brand-mark"
          />
          <div>
            <span className="brand-name">Neatve</span>
            <span className="brand-tag">{tag}</span>
          </div>
          <Mascot size={26} className="header-mascot" animated={false} />
        </Link>

        <div className="topbar-actions">
          <nav className="topnav" aria-label="Primary">
            {navLinks.map((link) => (
              <Link key={`${link.href}-${link.label}`} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <ExperienceToggle />
          <ThemeToggle />
        </div>
      </header>
    </div>
  );
}
