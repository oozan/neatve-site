import Image from "next/image";
import Link from "next/link";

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
        </Link>

        <nav className="topnav" aria-label="Primary">
          {navLinks.map((link) => (
            <Link key={`${link.href}-${link.label}`} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </header>
    </div>
  );
}
