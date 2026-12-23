import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/newsreader/standard.css";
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

export const viewport: Viewport = { themeColor: "#eceee9", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Without JavaScript the menu button cannot work, so show the links instead. */}
        <noscript>
          <style>{`@media (max-width: 760px) { .menu { display: none } .header { position: static } .header-row { flex-wrap: wrap; height: auto } .nav { display: flex; position: static; flex-direction: row; flex-wrap: wrap; padding: 0; background: none } .nav a { font-size: 15px; border: 0 } .collapsible > ul > li, .collapsible > dl > div { display: block !important } .more-button { display: none !important } }`}</style>
        </noscript>
      </body>
    </html>
  );
}
