import React from "react";
import { Inter, Cairo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CurrencyProvider } from "@/context/CurrencyContext";
import { AppProvider } from "@/context/AppContext";
import BrandSplash from "@/components/BrandSplash";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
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
    <html lang={lang} dir={dir} className={`${inter.variable} ${cairo.variable}`}>
      <body>
        {showSplash ? <BrandSplash lang={lang} /> : null}
        <AppProvider>
          <CurrencyProvider>
            {children}
            <Analytics />
          </CurrencyProvider>
        </AppProvider>
      </body>
    </html>
  );
}
