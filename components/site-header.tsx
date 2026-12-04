import Image from "next/image";
import Link from "next/link";
import { Mascot } from "@/components/mascot";
import { SiteNav } from "@/components/site-nav";
import { ThemeToggle } from "@/components/theme-toggle";

type SiteHeaderProps = {
  tag: string;
};

export function SiteHeader({ tag }: SiteHeaderProps) {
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
          <SiteNav />
          <ThemeToggle />
        </div>
      </header>
    </div>
  );
}
