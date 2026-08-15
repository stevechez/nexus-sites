import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// Set SITE_URL once a production domain exists (e.g. via `vercel env`).
// Falls back to localhost so metadata resolution never breaks in dev.
const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

const title = "Studio — Digital Products & AI Systems";
const description =
  "A premium digital and AI studio building high-performance websites, practical AI systems, and custom business platforms.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Studio",
  },
  description,
  openGraph: {
    title,
    description,
    siteName: "Studio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f1eb",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSerifDisplay.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
