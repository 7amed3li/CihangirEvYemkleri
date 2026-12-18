import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SofraHome from "@/components/SofraHome";
import { SUPPORTED_LOCALES, type Locale } from "@/i18n/translations";
import RestaurantJsonLd from "@/components/RestaurantJsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { getDatabaseMenu } from "@/lib/db/menu-loader";
import { SOFRA_TRANSLATIONS } from "@/data/sofraTranslations";
import { dishes } from "@/data/sofraMenu";

// Static with a one minute refresh: prices come from the database on
// each revalidation instead of rendering the page per visitor.
export const revalidate = 60;

export async function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

const HOME_DESCRIPTIONS: Record<string, string> = {
  tr: "Cihangir'de esnaf lokantası: her sabah pişen tencere yemekleri, karnıyarık, kuru fasulye, et sote, kıymalı ve kaşarlı pide, mercimek çorbası. Gel-al paket, Pazartesi ile Cumartesi 01.00'e kadar açık.",
  en: "A neighbourhood home kitchen in Cihangir, Beyoğlu: daily stews, stuffed eggplant, white bean stew, beef sauté, minced meat and cheese pide, lentil soup. Takeaway pickup, open until 01:00 Monday to Saturday.",
  ar: "مطبخ بيتي في جيهانغير ببيوغلو: يخنات يومية، باذنجان محشي باللحم، فاصوليا بيضاء، سوتيه لحم، بيدة باللحم المفروم وبيدة بالجبن، شوربة عدس. استلام سفري من المطعم، مفتوح حتى الواحدة ليلاً من الاثنين إلى السبت.",
  de: "Hausküche im Viertel Cihangir, Beyoğlu: Tagesgerichte, gefüllte Aubergine, weiße Bohnen, Rindfleisch-Sauté, Hackfleisch- und Käse-Pide, Linsensuppe. Abholung an der Theke, Montag bis Samstag bis 01:00 geöffnet.",
  fr: "Cuisine maison de quartier à Cihangir, Beyoğlu : plats du jour, aubergine farcie, haricots blancs, bœuf sauté, pide à la viande hachée et au fromage, soupe de lentilles. À emporter, ouvert jusqu'à 01h00 du lundi au samedi.",
  ru: "Домашняя кухня в Джихангире, Бейоглу: блюда дня, фаршированный баклажан, белая фасоль, соте из говядины, пиде с фаршем и сыром, чечевичный суп. Еда навынос, с понедельника по субботу открыто до 01:00.",
  es: "Cocina casera de barrio en Cihangir, Beyoğlu: guisos del día, berenjena rellena, alubias blancas, salteado de ternera, pide de carne picada y de queso, sopa de lentejas. Para llevar, abierto hasta la 01:00 de lunes a sábado.",
  it: "Cucina casalinga di quartiere a Cihangir, Beyoğlu: piatti del giorno, melanzana ripiena, fagioli bianchi, manzo saltato, pide con carne macinata e al formaggio, zuppa di lenticchie. Asporto, aperto fino all'01:00 dal lunedì al sabato.",
  zh: "Cihangir 街区家常厨房，Beyoğlu 区：每日炖菜、酿茄子、白豆炖菜、牛肉炒菜、肉末皮得和芝士皮得、扁豆汤。打包自提，周一至周六营业至凌晨01:00。",
  fa: "آشپزخانه خانگی محله‌ای در جیهانگیر بیوغلو: خوراک روز، بادمجان شکم‌پر، لوبیای سفید، خوراک گوشت، پیده گوشت چرخ‌کرده و پنیری، سوپ عدس. دریافت حضوری، دوشنبه تا شنبه تا ساعت ۰۱:۰۰ باز است.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    tr: "Cihangir Ev Yemekleri ve Pide | Beyoğlu'nda Tencere Yemeği, Gel-Al",
    en: "Turkish Home Cooking and Pide in Cihangir, Beyoğlu | Cihangir Ev Yemekleri",
    ar: "أكل بيتي تركي وبيدة في جيهانغير، بيوغلو | جيهانغير للمطبخ البيتي",
    de: "Türkische Hausmannskost und Pide in Cihangir, Beyoğlu | Cihangir Ev Yemekleri",
    fr: "Cuisine maison turque et pide à Cihangir, Beyoğlu | Cihangir Ev Yemekleri",
    ru: "Турецкая домашняя кухня и пиде в Джихангире, Бейоглу | Cihangir Ev Yemekleri",
    es: "Cocina casera turca y pide en Cihangir, Beyoğlu | Cihangir Ev Yemekleri",
    it: "Cucina casalinga turca e pide a Cihangir, Beyoğlu | Cihangir Ev Yemekleri",
    zh: "Cihangir 土耳其家常菜与皮得，Beyoğlu | Cihangir Ev Yemekleri",
    fa: "غذای خانگی ترکی و پیده در جیهانگیر، بیوغلو | آشپزخانه خانگی جیهانگیر",
  };

  const descriptions = HOME_DESCRIPTIONS;

  const title = titles[locale] ?? titles.tr;
  const description = descriptions[locale] ?? descriptions.tr;
  return buildPageMetadata({ locale, path: "", title, description });
}


export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  // Live prices for the six table dishes, keyed by dish id. The menu
  // loader falls back to the static menu when the database is away,
  // so the table never renders without prices.
  const { categories } = await getDatabaseMenu();
  const tableIds = new Set(dishes.map((d) => d.id));
  const prices: Record<string, number> = {};
  for (const category of categories) {
    for (const item of category.items) {
      if (tableIds.has(item.id)) prices[item.id] = item.price;
    }
  }

  const st = SOFRA_TRANSLATIONS[locale as Locale] || SOFRA_TRANSLATIONS.tr;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#253D2C]">
      <RestaurantJsonLd locale={locale} description={HOME_DESCRIPTIONS[locale] ?? HOME_DESCRIPTIONS.tr} />
      <Header locale={locale} />
      <main className="flex-1">
        <SofraHome locale={locale} st={st} prices={prices} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
