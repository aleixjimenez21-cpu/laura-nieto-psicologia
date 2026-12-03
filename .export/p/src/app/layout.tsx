import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyActions } from "@/components/layout/StickyActions";
import { ConsentBanner } from "@/components/layout/ConsentBanner";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { locale, localeTag } from "@/content/locale";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { alternatesFor, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";
import "./globals.css";

// Fuentes autoalojadas: sin peticiones a terceros (mejor rendimiento y RGPD).
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader.woff2", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", style: "italic" },
  ],
  weight: "200 800",
  variable: "--font-newsreader",
  display: "swap",
  fallback: ["Iowan Old Style", "Georgia", "serif"],
});

const hanken = localFont({
  src: "./fonts/hanken-grotesk.woff2",
  weight: "100 900",
  variable: "--font-hanken",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: DEFAULT_TITLE, template: "%s | " + site.brand },
  description: DEFAULT_DESCRIPTION,
  alternates: alternatesFor("/"),
  applicationName: site.brand,
  authors: [{ name: site.professional.name }],
  creator: site.professional.name,
  // Evita que el móvil convierta cifras del texto en enlaces de llamada.
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#f2efe9",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={localeTag[locale]} className={newsreader.variable + " " + hanken.variable}>
      <body>
        <a
          href="#contenido"
          className="sr-only-focusable fixed left-4 top-4 z-[60] bg-ink px-4 py-3 font-sans text-small text-paper"
        >
          {ui.skipToContent}
        </a>
        <MotionProvider>
          <Header />
          {/* El padding inferior deja sitio a la barra fija de acciones. */}
          <main id="contenido" tabIndex={-1} className="pb-16 outline-none lg:pb-0">
            {children}
          </main>
          <Footer />
          <StickyActions />
          <WhatsAppFab />
          <ConsentBanner />
        </MotionProvider>
      </body>
    </html>
  );
}
