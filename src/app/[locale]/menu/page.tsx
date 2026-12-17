import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MenuClient from "./MenuClient";
import { SUPPORTED_LOCALES } from "@/i18n/translations";
import { buildPageMetadata } from "@/lib/seo";
import {
  getDatabaseMenu,
  getPublishedDailyMenu,
  getActivePublicOffers,
} from "@/lib/db/menu-loader";

export const revalidate = 60;

export async function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

const MENU_TITLES: Record<string, string> = {
  tr: "Menü ve Fiyatlar | Cihangir Ev Yemekleri, Beyoğlu",
  en: "Menu and Prices | Cihangir Ev Yemekleri, Beyoğlu",
  ar: "قائمة الطعام والأسعار | جيهانغير للمطبخ البيتي، بيوغلو",
  de: "Speisekarte und Preise | Cihangir Ev Yemekleri, Beyoğlu",
  fr: "Menu et prix | Cihangir Ev Yemekleri, Beyoğlu",
  ru: "Меню и цены | Cihangir Ev Yemekleri, Бейоглу",
  es: "Menú y precios | Cihangir Ev Yemekleri, Beyoğlu",
  it: "Menu e prezzi | Cihangir Ev Yemekleri, Beyoğlu",
  zh: "菜单与价格 | Cihangir Ev Yemekleri，Beyoğlu",
  fa: "منو و قیمت‌ها | آشپزخانه خانگی جیهانگیر، بیوغلو",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles = MENU_TITLES;

  const descriptions: Record<string, string> = {
    tr: "Menü: karnıyarık, kuru fasulye, Kayseri mantısı, biber dolması, İzmir köfte, güveç, karışık pide, kaşarlı pide, kıymalı pide, mercimek ve ezogelin çorbası, az menü. Cihangir, Beyoğlu; gel-al paket yapılır.",
    en: "Menu: stuffed eggplant, white bean stew, Kayseri manti, stuffed peppers, Izmir meatballs, clay pot stew, mixed pide, cheese pide, minced meat pide, lentil and ezogelin soup, half portions. Cihangir, Beyoğlu, takeaway pickup.",
    ar: "المنيو: باذنجان محشي باللحم، فاصوليا بيضاء، مانتي قيصري، فلفل محشي، كفتة إزمير، طاجن غوفيتش، بيدة مشكلة، بيدة بالجبن، بيدة باللحم المفروم، شوربة عدس وإيزوجيلين، أنصاف حصص. جيهانغير، بيوغلو، استلام سفري.",
    de: "Speisekarte: gefüllte Aubergine, weiße Bohnen, Kayseri Manti, gefüllte Paprika, Izmir Köfte, Tontopfgericht, gemischte Pide, Käse-Pide, Hackfleisch-Pide, Linsen- und Ezogelin-Suppe, halbe Portionen. Cihangir, Beyoğlu, Abholung.",
    fr: "Menu : aubergine farcie, haricots blancs, manti de Kayseri, poivrons farcis, köfte d'Izmir, plat en pot de terre, pide mixte, pide au fromage, pide à la viande hachée, soupe de lentilles et ezogelin, demi-portions. Cihangir, Beyoğlu, à emporter.",
    ru: "Меню: фаршированный баклажан, белая фасоль, манты по-кайсерийски, фаршированный перец, измирские кёфте, блюдо в глиняном горшке, смешанная пиде, пиде с сыром, пиде с фаршем, чечевичный суп и эзогелин, половинные порции. Джихангир, Бейоглу, навынос.",
    es: "Menú: berenjena rellena, alubias blancas, manti de Kayseri, pimientos rellenos, köfte de Esmirna, guiso en cazuela de barro, pide mixta, pide de queso, pide de carne picada, sopa de lentejas y ezogelin, medias raciones. Cihangir, Beyoğlu, para llevar.",
    it: "Menu: melanzana ripiena, fagioli bianchi, manti di Kayseri, peperoni ripieni, köfte di Smirne, stufato in coccio, pide mista, pide al formaggio, pide con carne macinata, zuppa di lenticchie ed ezogelin, mezze porzioni. Cihangir, Beyoğlu, asporto.",
    zh: "菜单：酿茄子、白豆炖菜、开塞利曼特、酿甜椒、伊兹密尔肉丸、陶罐炖菜、什锦皮得、芝士皮得、肉末皮得、扁豆汤和 Ezogelin 汤、半份菜。Cihangir，Beyoğlu，打包自提。",
    fa: "منو: بادمجان شکم‌پر، لوبیای سفید، مانتی قیصری، فلفل شکم‌پر، کوفته ازمیر، خوراک گلی، پیده مخلوط، پیده پنیری، پیده گوشت چرخ‌کرده، سوپ عدس و ازوگلین، نیم‌پرس. جیهانگیر، بیوغلو، دریافت حضوری.",
  };

  const title = titles[locale] ?? titles.tr;
  const description = descriptions[locale] ?? descriptions.tr;
  return buildPageMetadata({ locale, path: "/menu", title, description });
}

export default async function MenuPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Fetch live categories, daily menu, and offers in parallel
  const [{ categories: allCategories }, dailyMenu, offers] = await Promise.all([
    getDatabaseMenu(),
    getPublishedDailyMenu(locale),
    getActivePublicOffers(locale),
  ]);

  // Send the browser only this page's language plus Turkish titles.
  // The full ten-locale name and description table for every dish
  // used to ride inside the HTML of every menu visit.
  const categories = allCategories.map((cat) => ({
    ...cat,
    category: {
      tr: cat.category.tr,
      en: (cat.category as any)[locale] || cat.category.en || cat.category.tr,
      [locale]: (cat.category as any)[locale] || cat.category.tr,
    },
    items: cat.items.map((item) => ({
      ...item,
      name: {
        tr: item.name.tr,
        en: (item.name as any)[locale] || item.name.en || item.name.tr,
        [locale]: (item.name as any)[locale] || item.name.tr,
      },
      descriptions: {
        tr: item.descriptions?.tr,
        [locale]: item.descriptions?.[locale as keyof typeof item.descriptions],
      },
    })),
  }));

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7]">
      {/* Sticky Ottoman Header */}
      <Header locale={locale} />

      {/* Main Interactive Menu Client */}
      <main className="flex-1">
        <h1 className="sr-only">
          {(MENU_TITLES[locale] ?? MENU_TITLES.tr).replace(" | ", " · ")}
        </h1>
        <MenuClient
          categories={categories}
          dailyMenu={dailyMenu}
          offers={offers}
        />
      </main>

      {/* Ottoman Divider & Footer */}
      <Footer locale={locale} />
    </div>
  );
}
