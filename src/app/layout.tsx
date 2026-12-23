import "@fontsource-variable/schibsted-grotesk";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import "./globals.css";

const title = `${site.name}, full-stack mobile application developer`;

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title,
  description: site.description,
  alternates: site.url ? { canonical: "/" } : undefined,
  openGraph: { title, description: site.description, type: "profile", siteName: site.name, images: site.url ? ["/og.png"] : undefined },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f5b82e", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
