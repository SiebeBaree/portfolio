import type { Metadata, Viewport } from "next";
import { Pliant } from "next/font/google";

import { SITE } from "@/content/site";

import "./globals.css";

const pliant = Pliant({
  subsets: ["latin"],
  adjustFontFallback: false,
  variable: "--font-pliant",
  // Slots are measured once the font is in, so never paint a fallback first.
  display: "block",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  twitter: {
    card: "summary_large_image",
    site: SITE.handle,
    creator: SITE.handle,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={pliant.variable}>
      <body>{children}</body>
    </html>
  );
}
