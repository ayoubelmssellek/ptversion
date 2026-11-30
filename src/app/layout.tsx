import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import Script from "next/script";
import AppChrome from "@/components/AppChrome";
import JsonLd from "@/components/JsonLd";
import { organizationJsonLd, siteConfig, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

/** PayControl buyer-check script (Observe → On). Required for API checkouts. */
const PAYCONTROL_ANTIFRAUD_SRC = "https://go.paymentcheckout.me/s/s_0n5jpt3nji6q7o5v.js";

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ogImage = new URL(siteConfig.ogImage, siteConfig.url).toString();

/** Explicit mobile viewport — checklist item for mobile-friendly pages. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: "%s | PortugalIPTV",
  },
  description: siteConfig.defaultDescription,
  authors: [{ name: "PortugalIPTV" }],
  creator: "PortugalIPTV",
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "PortugalIPTV — IPTV Portugal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" className={`${dmSans.variable} h-full`}>
      <body className={`${dmSans.className} flex min-h-full flex-col antialiased`}>
        <Script src={PAYCONTROL_ANTIFRAUD_SRC} strategy="beforeInteractive" />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
