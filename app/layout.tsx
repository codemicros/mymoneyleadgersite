import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "My Money Ledger - Money Manager & Expense Tracker", template: "%s | My Money Ledger" },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  manifest: "/site.webmanifest",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.url, siteName: site.name, title: "My Money Ledger - Money Manager & Expense Tracker", description: site.description, images: [{ url: "/assets/seo-social.jpg", width: 1200, height: 630, alt: "My Money Ledger money manager and expense tracker" }] },
  twitter: { card: "summary_large_image", title: "My Money Ledger - Money Manager & Expense Tracker", description: site.description, images: ["/assets/seo-social.jpg"] },
  robots: { index: true, follow: true },
  icons: { icon: "/assets/app-icon.png", apple: "/assets/app-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ScrollProgress /><Header /><main>{children}</main><Footer /></body></html>;
}
