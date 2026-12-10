import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SofraHome from "@/components/SofraHome";
import PriceDisplay from "@/components/PriceDisplay";
import { OttomanSeal, StoneOven, CookingPot, OttomanStar } from "@/components/BrandIcons";
import {
  MapPin,
  PhoneCall,
  ArrowRight,
  ArrowLeft,
  Truck,
  Clock,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  BookOpen,
} from "lucide-react";
import { getDictionary, SUPPORTED_LOCALES } from "@/i18n/translations";
import { prisma } from "@/lib/db/prisma";
import RestaurantJsonLd from "@/components/RestaurantJsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { menuData } from "@/data/menuData";
import { getDishDisplay } from "@/data/dishTranslations";
import { RESTAURANT_CONFIG } from "@/data/restaurantConfig";

export const revalidate = 0;

export async function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

const HOME_DESCRIPTIONS: Record<string, string> = {
  tr: "Cihangir'de esnaf lokantası: her sabah pişen tencere yemekleri, karnıyarık, kuru fasulye, Kayseri mantısı, karışık ve kaşarlı pide, mercimek çorbası. Gel-al paket, Pazartesi ile Cumartesi 01.00'e kadar açık.",
  en: "A neighbourhood home kitchen in Cihangir, Beyoğlu: daily stews, stuffed eggplant, white bean stew, Kayseri manti, mixed and cheese pide, lentil soup. Takeaway pickup, open until 01:00 Monday to Saturday.",
  ar: "مطبخ بيتي في جيهانغير ببيوغلو: يخنات يومية، باذنجان محشي باللحم، فاصوليا بيضاء، مانتي قيصري، بيدة مشكلة وبيدة بالجبن، شوربة عدس. استلام سفري من المطعم، مفتوح حتى الواحدة ليلاً من الاثنين إلى السبت.",
  de: "Hausküche im Viertel Cihangir, Beyoğlu: Tagesgerichte, gefüllte Aubergine, weiße Bohnen, Kayseri Manti, gemischte Pide und Käse-Pide, Linsensuppe. Abholung an der Theke, Montag bis Samstag bis 01:00 geöffnet.",
  fr: "Cuisine maison de quartier à Cihangir, Beyoğlu : plats du jour, aubergine farcie, haricots blancs, manti de Kayseri, pide mixte et pide au fromage, soupe de lentilles. À emporter, ouvert jusqu'à 01h00 du lundi au samedi.",
  ru: "Домашняя кухня в Джихангире, Бейоглу: блюда дня, фаршированный баклажан, белая фасоль, манты по-кайсерийски, смешанная пиде и пиде с сыром, чечевичный суп. Еда навынос, с понедельника по субботу открыто до 01:00.",
  es: "Cocina casera de barrio en Cihangir, Beyoğlu: guisos del día, berenjena rellena, alubias blancas, manti de Kayseri, pide mixta y de queso, sopa de lentejas. Para llevar, abierto hasta la 01:00 de lunes a sábado.",
  it: "Cucina casalinga di quartiere a Cihangir, Beyoğlu: piatti del giorno, melanzana ripiena, fagioli bianchi, manti di Kayseri, pide mista e al formaggio, zuppa di lenticchie. Asporto, aperto fino all'01:00 dal lunedì al sabato.",
  zh: "Cihangir 街区家常厨房，Beyoğlu 区：每日炖菜、酿茄子、白豆炖菜、开塞利曼特、什锦皮得和芝士皮得、扁豆汤。打包自提，周一至周六营业至凌晨01:00。",
  fa: "آشپزخانه خانگی محله‌ای در جیهانگیر بیوغلو: خوراک روز، بادمجان شکم‌پر، لوبیای سفید، مانتی قیصری، پیده مخلوط و پنیری، سوپ عدس. دریافت حضوری، دوشنبه تا شنبه تا ساعت ۰۱:۰۰ باز است.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);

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

async function FeaturedDishes({ locale }: { locale: string }) {
  let displayItems: {
    id: string;
    turkishTitle: string;
    localizedName: string;
    desc: string;
    price: number | string;
    image?: string;
    isPide: boolean;
  }[] = [];

  try {
    const products = await prisma.product.findMany({
      where: { isActive: true },
      include: {
        translations: { where: { locale: { in: [locale, "tr"] } } },
        category: {
          include: { translations: { where: { locale } } },
        },
      },
      take: 6,
      orderBy: { orderIndex: "asc" },
    });

    if (products.length > 0) {
      displayItems = products.map((prod) => {
        const trans = prod.translations.find((t) => t.locale === locale);
        const trTrans = prod.translations.find((t) => t.locale === "tr");
        const turkishTitle = trTrans?.name || prod.slug;
        const localizedName = trans?.name || turkishTitle;

        return {
          id: prod.slug || prod.id,
          turkishTitle,
          localizedName,
          desc: trans?.description || "",
          price: prod.basePriceTRY.toString(),
          image: prod.imageUrl || undefined,
          isPide: Boolean(prod.category?.slug.includes("pide")),
        };
      });
    }
  } catch (err) {
    // Graceful fallback to static menuData below
  }

  // Fallback to signature dishes from verified menuData
  if (displayItems.length === 0) {
    const signatureDishes = menuData
      .flatMap((c) => c.items)
      .filter((i) => i.tags?.includes("signature") || i.trending)
      .slice(0, 6);

    displayItems = signatureDishes.map((item) => {
      const { turkishTitle, localizedName, localizedDesc } = getDishDisplay(item, locale);
      return {
        id: item.id,
        turkishTitle,
        localizedName,
        desc: localizedDesc || "",
        price: item.price,
        image: item.image,
        isPide: item.id.includes("pide"),
      };
    });
  }

  const isRtl = locale === "ar" || locale === "fa";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {displayItems.map((dish) => (
        <Link
          key={dish.id}
          href={`/${locale}/dish/${dish.id}`}
          className="group rounded-2xl bg-[#FFFAF0] border border-[#253D2C]/14 hover:border-[#253D2C]/35 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between text-start"
          dir={isRtl ? "rtl" : "ltr"}
        >
          {/* Dish Image / Icon Banner */}
          <div className="relative w-full h-44 sm:h-48 bg-[#F6F1E7] overflow-hidden flex items-center justify-center border-b border-[#253D2C]/12">
            {dish.image ? (
              <Image
                src={dish.image}
                alt={dish.turkishTitle}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="text-[#596752]/60 flex flex-col items-center gap-2 group-hover:scale-110 transition-transform duration-300">
                {dish.isPide ? <StoneOven size={44} /> : <CookingPot size={44} />}
                <span className="text-[11px] font-bold text-[#76816E] tracking-wide uppercase">
                  {dish.isPide ? "Pide" : "Ev Yemeği"}
                </span>
              </div>
            )}

            {/* Daily Fresh Tag */}
            <div className="absolute top-2.5 start-2.5 z-10">
              <span className="px-2.5 py-1 bg-[#354D37] text-[#FFFFFF] text-[10px] font-bold rounded-md shadow-xs uppercase tracking-wide">
                {locale === "ar" ? "طازج يومياً" : locale === "en" ? "Fresh Daily" : "Günlük Taze"}
              </span>
            </div>
          </div>

          {/* Dish Content */}
          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h3
                  className="text-base sm:text-lg font-bold text-[#253D2C] group-hover:text-[#C64C32] transition-colors line-clamp-1"
                  style={{ fontFamily: "var(--font-cairo)" }}
                >
                  {dish.turkishTitle}
                </h3>
              </div>

              {locale !== "tr" && dish.localizedName && dish.localizedName !== dish.turkishTitle && (
                <p className="text-xs font-semibold text-[#596752] mb-2 line-clamp-1">
                  {dish.localizedName}
                </p>
              )}

              {dish.desc && (
                <p className="text-xs text-[#76816E] leading-relaxed line-clamp-2 mb-4">
                  {dish.desc}
                </p>
              )}
            </div>

            {/* Bottom: Price & Detail Action */}
            <div className="pt-3 border-t border-[#253D2C]/12 flex items-center justify-between">
              <PriceDisplay priceTRY={dish.price} />
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#596752] group-hover:translate-x-1 transition-transform">
                <span>{locale === "ar" ? "التفاصيل" : locale === "en" ? "Details" : "Detaylar"}</span>
                {isRtl ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const isRtl = locale === "ar" || locale === "fa";

  const heroTitles: Record<string, string> = {
    tr: "Cihangir Ev Yemekleri & Pide",
    en: "Cihangir Home Kitchen & Pide",
    ar: "جيهانغير للمطبخ البيتي وفطائر البيدة",
    fa: "آشپزخانه خانگی جیهانگیر و پیده",
    de: "Cihangir Hausküche & Pide",
    fr: "Cihangir Cuisine Maison & Pide",
    ru: "Cihangir Домашняя Кухня & Пиде",
    es: "Cihangir Cocina Casera & Pide",
    it: "Cihangir Cucina Casalinga & Pide",
    zh: "贾汉吉尔家常菜 & 皮得",
  };

  const heroBadges: Record<string, string> = {
    tr: "Cihangir'in Kalbinde Geleneksel Tatlar",
    en: "Traditional Flavors in the Heart of Cihangir",
    ar: "نكهات أصيلة في قلب جيهانغير",
    fa: "طعم‌های اصیل در قلب جیهانگیر",
    de: "Traditionelle Aromen im Herzen von Cihangir",
    fr: "Saveurs Traditionnelles au Cœur de Cihangir",
    ru: "Традиционные Вкусы в Сердце Джихангира",
    es: "Sabores Tradicionales en el Corazón de Cihangir",
    it: "Sapori Tradizionali nel Cuore di Cihangir",
    zh: "贾汉吉尔核心地带的正宗风味",
  };

  const heroTitle = heroTitles[locale] ?? heroTitles.tr;
  const heroBadge = heroBadges[locale] ?? heroBadges.tr;

  const featureCards = [
    {
      title: locale === "ar" ? "فرن حجري تقليدي" : locale === "en" ? "Pide" : "Geleneksel Pide",
      desc:
        locale === "ar"
          ? "فطائر بيدة طازجة مقرمشة تُخبز فور طلبكم على نار الحجر الأصيل."
          : locale === "en"
          ? "Crispy artisan pide rolled and stone-baked fresh to your order."
          : "Siparişinizle taze açılıp taptaze fırından çıkan sıcacık çıtır pideler.",
      icon: <StoneOven size={26} />,
    },
    {
      title: locale === "ar" ? "طبخ بيتي يومي طازج" : locale === "en" ? "Daily Home Stews" : "Günlük Taze Tencere",
      desc:
        locale === "ar"
          ? "يخنات وطواجن تركية عريقة وشوربات ساخنة تُطهى كل صباح بكل حب."
          : locale === "en"
          ? "Slow-simmered Turkish home stews and warm soups prepared daily."
          : "Her sabah sevgiyle kaynayan sulu ev yemekleri ve taze çorbalar.",
      icon: <CookingPot size={26} />,
    },
    {
      title: locale === "ar" ? "استلام من المطعم" : locale === "en" ? "Takeaway" : "Gel-al",
      desc:
        locale === "ar"
          ? "اطلب بالهاتف واستلم طلبك ساخنا من الكاونتر. لا يوجد توصيل بالمندوب."
          : locale === "en"
          ? "Order by phone, pick it up hot from the counter. We do not deliver by courier."
          : "Siparişini telefonda ver, tezgahtan sıcacık al. Kurye ile teslimatımız yok.",
      icon: <Truck size={26} />,
    },
    {
      title: locale === "ar" ? "مكونات نقية وطبيعية" : locale === "en" ? "Finest Halal Ingredients" : "Özenli & Helal Malzeme",
      desc:
        locale === "ar"
          ? "سمن طبيعي، خضروات طازجة يومية، ولحوم حلال طازجة وموثوقة."
          : locale === "en"
          ? "Natural butter, fresh seasonal vegetables, and trusted halal meats."
          : "Doğal tereyağı, taze sebzeler ve güvenilir yerel kasaplardan etler.",
      icon: <Sparkles size={26} />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#253D2C]">
      {/* Schema.org Structured Data */}
      <RestaurantJsonLd locale={locale} description={HOME_DESCRIPTIONS[locale] ?? HOME_DESCRIPTIONS.tr} />

      {/* Top Header */}
      <Header locale={locale} dict={dict} />

      <SofraHome locale={locale} />

      {/* Footer */}
      <Footer locale={locale} dict={dict} />
    </div>
  );
}
