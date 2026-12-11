import React from "react";
import { Inter, Cairo, Playfair_Display } from "next/font/google";
import LazyAnalytics from "@/components/LazyAnalytics";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { AppProvider } from "@/context/AppContext";
import BrandSplash from "@/components/BrandSplash";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

// Display font for headings and Arabic pages. Never preloaded:
// Inter carries first paint, Cairo swaps in when it arrives.
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "optional",
  preload: false,
});

// Arabic and Persian pages render body text in Cairo, so there the
// font must swap in even when it arrives late.
const cairoSwap = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  preload: false,
});

// Display serif for the home table scene. Self hosted through
// next/font instead of a render blocking Google Fonts import, and
// not preloaded because the splash paints first anyway.
const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  style: "normal",
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "optional",
  preload: false,
});

/**
 * Shared <html>/<body> shell for every root layout ([locale] and admin).
 * Lets each root layout server-render the correct `lang` and `dir`
 * instead of a hard-coded lang="tr" for all ten locales.
 */
export default function RootDocument({
  lang,
  dir = "ltr",
  showSplash = true,
  children,
}: {
  lang: string;
  dir?: "ltr" | "rtl";
  showSplash?: boolean;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} dir={dir} className={`${inter.variable} ${lang === "ar" || lang === "fa" ? cairoSwap.variable : cairo.variable} ${playfair.variable}`}>
      <body>
        {showSplash ? <BrandSplash lang={lang} /> : null}
        <AppProvider initialLocale={lang}>
          <CurrencyProvider>
            {children}
            <LazyAnalytics />
          </CurrencyProvider>
        </AppProvider>
      </body>
    </html>
  );
}
