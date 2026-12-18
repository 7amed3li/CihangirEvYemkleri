import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretLeft } from "@phosphor-icons/react/dist/ssr";
import { menuData } from "@/data/menuData";
import { getDishDisplay } from "@/data/dishTranslations";
import { SUPPORTED_LOCALES, Locale, getDictionary } from "@/i18n/translations";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CookingPot, StoneOven } from "@/components/BrandIcons";
import { Coffee, CupSoda, GlassWater } from "lucide-react";
import DishDetailClient from "./DishDetailClient";
import { getDatabaseMenu } from "@/lib/db/menu-loader";

// Prices come from the database menu, same source as home and menu.
// The static menuData price is only a fallback when the database is away
// or the dish is not active there (owner decision pending for those).
export const revalidate = 60;

async function resolveDish(id: string) {
  const item = menuData.flatMap((c) => c.items).find((i) => i.id === id);
  if (!item) return undefined;
  const { categories } = await getDatabaseMenu();
  for (const category of categories) {
    const dbItem = category.items.find((i) => i.id === id);
    if (dbItem) return { ...item, price: dbItem.price };
  }
  return item;
}

// Search snippet line per locale: price, place, service, closing time.
const SNIPPET: Record<string, (price: number) => string> = {
  tr: (p) => `Cihangir, Beyoğlu'nda ${p} ₺. Masada ve gel-al servis, 01.00'e kadar açık (Pazar 00.00).`,
  en: (p) => `${p} ₺ in Cihangir, Beyoğlu. Dine-in and takeaway pickup, open until 01:00 (Sunday 00:00).`,
  ar: (p) => `بسعر ${p} ليرة في جيهانغير، بيوغلو. أكل في المكان واستلام سفري، مفتوح حتى 01:00 (الأحد 00:00).`,
  ru: (p) => `${p} ₺ в Джихангире, Бейоглу. Зал и самовывоз, открыто до 01:00 (воскресенье до 00:00).`,
  fa: (p) => `${p} لیر در جهانگیر، بی‌اوغلو. سرو در سالن و تحویل حضوری، باز تا ساعت 01:00 (یکشنبه 00:00).`,
  fr: (p) => `${p} ₺ à Cihangir, Beyoğlu. Sur place et à emporter, ouvert jusqu'à 01h00 (dimanche 00h00).`,
  de: (p) => `${p} ₺ in Cihangir, Beyoğlu. Vor Ort und zum Mitnehmen, geöffnet bis 01:00 Uhr (Sonntag 00:00).`,
  it: (p) => `${p} ₺ a Cihangir, Beyoğlu. Al tavolo e da asporto, aperto fino alle 01:00 (domenica 00:00).`,
  es: (p) => `${p} ₺ en Cihangir, Beyoğlu. Para comer aquí y para llevar, abierto hasta la 01:00 (domingo 00:00).`,
  zh: (p) => `吉汉吉尔贝伊奥卢，${p} 里拉。堂食和自取，营业至凌晨01:00（周日00:00）。`,
};

export async function generateStaticParams() {
  const params: { locale: string; id: string }[] = [];
  menuData.forEach((category) => {
    category.items.forEach((item) => {
      if (item.id) {
        SUPPORTED_LOCALES.forEach((locale) => {
          params.push({ locale, id: item.id });
        });
      }
    });
  });
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const item = await resolveDish(id);

  if (!item) return { title: "404", robots: { index: false } };

  const { turkishTitle, localizedName, localizedDesc } = getDishDisplay(
    item,
    locale
  );

  const title =
    locale === "tr" || !localizedName || localizedName === turkishTitle
      ? `${turkishTitle} ${item.price} ₺ | Cihangir Ev Yemekleri & Pide`
      : `${turkishTitle} (${localizedName}) ${item.price} ₺ | Cihangir Ev Yemekleri & Pide`;

  const snippet = (SNIPPET[locale] ?? SNIPPET.tr)(item.price);
  const description = localizedDesc
    ? `${localizedDesc} ${snippet}`
    : `${turkishTitle} - Cihangir Ev Yemekleri & Pide, Beyoğlu, İstanbul. ${snippet}`;

  return buildPageMetadata({
    locale,
    path: `/dish/${id}`,
    title,
    description,
    image: item.image ? { url: item.image, alt: turkishTitle } : undefined,
  });
}

export default async function DishPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const dict = getDictionary(locale);
  const item = await resolveDish(id);

  if (!item) {
    notFound();
  }

  const { turkishTitle, localizedName, localizedDesc, formattedDesc } =
    getDishDisplay(item, locale);

  const isRTL = locale === "ar" || locale === "fa";

  const backToMenuText =
    locale === "ar"
      ? "العودة إلى القائمة"
      : locale === "fa"
      ? "بازگشت به منو"
      : locale === "en"
      ? "Back to Menu"
      : locale === "ru"
      ? "Назад в меню"
      : locale === "fr"
      ? "Retour au menu"
      : locale === "de"
      ? "Zurück zur Speisekarte"
      : locale === "it"
      ? "Torna al menu"
      : locale === "es"
      ? "Volver al menú"
      : locale === "zh"
      ? "返回菜单"
      : "Menüye Dön";

  const menuItemSchema = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: turkishTitle,
    alternateName: localizedName && localizedName !== turkishTitle ? localizedName : undefined,
    description: localizedDesc || `${turkishTitle} - Cihangir Ev Yemekleri & Pide`,
    image: item.image ? `${SITE_URL}${item.image}` : undefined,
    inLanguage: locale,
    offers: {
      "@type": "Offer",
      price: item.price,
      priceCurrency: "TRY",
    },
    suitableForDiet: item.tags?.includes("vegetarian")
      ? "https://schema.org/VegetarianDiet"
      : undefined,
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7]" dir={isRTL ? "rtl" : "ltr"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(menuItemSchema).replace(/</g, "\\u003c"),
        }}
      />
      {/* Sticky Header with active language & currency support */}
      <Header locale={locale} />

      <main className="flex-1 py-8 px-4 sm:px-6 max-w-4xl mx-auto w-full">
        {/* Back Button linking directly to the dish anchor on the menu */}
        <Link prefetch={false}
          href={`/${locale}/menu#${item.id}`}
          className="inline-flex items-center gap-2 text-[#596752] hover:text-[#253D2C] font-bold text-sm mb-6 transition-colors group cursor-pointer"
        >
          <CaretLeft
            size={18}
            weight="bold"
            className={`transition-transform group-hover:-translate-x-1 ${
              isRTL ? "rotate-180 group-hover:translate-x-1" : ""
            }`}
          />
          <span>{backToMenuText}</span>
        </Link>

        {/* Dish Showcase Card */}
        <div className="bg-[#FFFAF0] rounded-2xl shadow-xl overflow-hidden border-2 border-[#253D2C]/20 flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="w-full md:w-1/2 min-h-[300px] md:min-h-[420px] relative bg-[#F6F1E7] flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-e border-[#253D2C]/12">
            {item.image && !["turk-kahvesi", "ayran", "bitki-caylari", "cola", "cay", "fanta", "meyve-sulari", "nescafe", "soda", "su"].includes(item.id) ? (
              <Image
                src={item.image}
                alt={turkishTitle}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-center text-[#596752]">
                <div className="w-20 h-20 rounded-full bg-[#FFFAF0] border-2 border-[#253D2C]/17 flex items-center justify-center mb-3 shadow-xs">
                  {["cay", "turk-kahvesi", "nescafe", "bitki-caylari"].includes(item.id) ? (
                    <Coffee size={40} className="text-[#596752]" />
                  ) : ["ayran", "cola", "fanta", "meyve-sulari", "soda", "su"].includes(item.id) ? (
                    item.id === "su" || item.id === "soda" ? (
                      <GlassWater size={40} className="text-[#354D37]" />
                    ) : (
                      <CupSoda size={40} className="text-[#354D37]" />
                    )
                  ) : item.id.includes("pide") ? (
                    <StoneOven size={42} className="text-[#596752]" />
                  ) : (
                    <CookingPot size={42} className="text-[#596752]" />
                  )}
                </div>
                <span className="text-sm font-bold text-[#5F6B55]">{turkishTitle}</span>
              </div>
            )}
          </div>

          {/* Dish Details Section with Live Currency & Cart Interaction */}
          <DishDetailClient
            item={item}
            locale={locale}
            turkishTitle={turkishTitle}
            localizedName={localizedName}
            localizedDesc={localizedDesc}
            formattedDesc={formattedDesc}
            isRTL={isRTL}
          />
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
