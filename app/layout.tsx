import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { BandeauCookies } from "@/components/ui/BandeauCookies";
import { COOKIES } from "@/content/navigation";
import { SITE } from "@/lib/config/marque";
import "./globals.css";
import "@/components/motion/boucles.css";

// Sous-ensemble latin seul : accents français et œ inclus. Italique pour le mot clé des titres.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.nom, template: `%s | ${SITE.nom}` },
  description: SITE.description,
  applicationName: SITE.nom,
  openGraph: {
    type: "website",
    locale: "fr_BJ",
    siteName: SITE.nom,
    title: SITE.nom,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: SITE.nom, description: SITE.description },
};

export const viewport: Viewport = {
  themeColor: "#F6F0E2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${instrument.variable}`}>
      <body className="flex min-h-screen flex-col">
        <noscript>
          <style>{".split-parent, .invisible { visibility: visible !important; }"}</style>
        </noscript>
        {children}
        <BandeauCookies {...COOKIES} />
      </body>
    </html>
  );
}
