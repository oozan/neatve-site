import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { ExperienceSync } from "@/components/experience-toggle";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://neatve.com"),
  title: {
    default: "Neatve | Simple software for everyday jobs",
    template: "%s | Neatve",
  },
  description:
    "Neatve makes six small products that each do one job. You can start with all of them for free.",
  applicationName: "Neatve",
  authors: [{ name: "Neatve" }],
  creator: "Neatve",
  publisher: "Neatve",
  openGraph: {
    title: "Neatve | Simple software for everyday jobs",
    description:
      "Neatve makes six small products that each do one job. You can start with all of them for free.",
    url: "https://neatve.com",
    siteName: "Neatve",
    images: [
      {
        url: "/brand/neatve-mark.png",
        width: 512,
        height: 512,
        alt: "Neatve mark",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Neatve | Simple software for everyday jobs",
    description:
      "Neatve makes six small products that each do one job. You can start with all of them for free.",
    images: ["/brand/neatve-mark.png"],
  },
  icons: {
    icon: "/brand/neatve-mark.png",
    apple: "/brand/neatve-mark.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${sans.variable}`}>
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem('neatve-theme');var e=localStorage.getItem('neatve-experience');document.documentElement.dataset.theme=t==='dark'?'dark':'light';document.documentElement.dataset.experience=e==='agentic'&&location.pathname==='/'?'agentic':'normal'}catch(err){}`}
        </Script>
        <ExperienceSync />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
