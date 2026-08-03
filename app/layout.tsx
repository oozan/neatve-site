import type { Metadata } from "next";
import { Bodoni_Moda, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://neatve.com"),
  title: {
    default: "Neatve | Premium software house",
    template: "%s | Neatve",
  },
  description:
    "Neatve presents focused software for AI workflow, finance operations, modern learning, and building compliance.",
  applicationName: "Neatve",
  authors: [{ name: "Neatve" }],
  creator: "Neatve",
  publisher: "Neatve",
  openGraph: {
    title: "Neatve | Premium software house",
    description:
      "A private software house building focused products for AI workflow, finance operations, modern learning, and building compliance.",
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
    title: "Neatve | Premium software house",
    description:
      "Focused software products for AI workflow, finance operations, modern learning, and building compliance.",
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
          {`try{var t=localStorage.getItem('neatve-theme');var e=localStorage.getItem('neatve-experience');document.documentElement.dataset.theme=t==='dark'?'dark':'light';document.documentElement.dataset.experience=e==='agentic'?'agentic':'normal'}catch(err){}`}
        </Script>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
