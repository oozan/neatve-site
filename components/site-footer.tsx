import Link from "next/link";

const footerLinks = [
  { href: "/company", label: "Company" },
  { href: "/app", label: "Products" },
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
        <span>Private software house for focused commercial products.</span>
      </div>
      <nav aria-label="Footer">
        {footerLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
