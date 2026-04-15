import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neatve | Product company for sharp digital tools",
  description:
    "Neatve is the brand home for PromptKick, Content Catalyst, and JuniorDev Lab.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
