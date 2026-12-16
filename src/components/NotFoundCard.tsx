"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CookingPot } from "@/components/BrandIcons";
import { Home, Utensils } from "lucide-react";

const COPY: Record<
  string,
  { heading: string; body: string; home: string; menu: string }
> = {
  tr: {
    heading: "Sayfa Bulunamadı",
    body: "Aradığınız yemek veya sayfa taşınmış veya artık mevcut olmayabilir. Lezzetli menümüzü keşfetmeye devam edebilirsiniz.",
    home: "Ana Sayfa",
    menu: "Menüyü Gör",
  },
  en: {
    heading: "Page Not Found",
    body: "The dish or page you are looking for may have moved or may no longer exist. You can keep exploring our menu.",
    home: "Home",
    menu: "View the Menu",
  },
  ar: {
    heading: "الصفحة غير موجودة",
    body: "الصفحة أو الطبق الذي تبحث عنه ربما نُقل أو لم يعد متاحاً. يمكنك متابعة استكشاف قائمتنا.",
    home: "الصفحة الرئيسية",
    menu: "عرض القائمة",
  },
  de: {
    heading: "Seite nicht gefunden",
    body: "Das Gericht oder die Seite, die Sie suchen, wurde vielleicht verschoben oder existiert nicht mehr. Stöbern Sie gern weiter in unserer Speisekarte.",
    home: "Startseite",
    menu: "Speisekarte ansehen",
  },
  ru: {
    heading: "Страница не найдена",
    body: "Блюдо или страница, которую вы ищете, могли переехать или больше не существуют. Продолжайте изучать наше меню.",
    home: "Главная",
    menu: "Посмотреть меню",
  },
  es: {
    heading: "Página no encontrada",
    body: "El plato o la página que busca puede haberse movido o ya no existir. Siga explorando nuestro menú.",
    home: "Inicio",
    menu: "Ver el menú",
  },
  fa: {
    heading: "صفحه پیدا نشد",
    body: "غذا یا صفحه‌ای که دنبالش هستید شاید جابه‌جا شده یا دیگر وجود ندارد. می‌توانید منوی ما را ببینید.",
    home: "خانه",
    menu: "مشاهده منو",
  },
  fr: {
    heading: "Page introuvable",
    body: "Le plat ou la page que vous cherchez a peut-être déménagé ou n'existe plus. Continuez à découvrir notre carte.",
    home: "Accueil",
    menu: "Voir le menu",
  },
  it: {
    heading: "Pagina non trovata",
    body: "Il piatto o la pagina che cercate potrebbe essere stato spostato o non esistere più. Continuate a esplorare il nostro menù.",
    home: "Home",
    menu: "Vedi il menù",
  },
  zh: {
    heading: "页面未找到",
    body: "您寻找的菜品或页面可能已移动或不再存在。您可以继续浏览我们的菜单。",
    home: "首页",
    menu: "查看菜单",
  },
};

export default function NotFoundCard() {
  const [locale, setLocale] = useState("tr");
  const copy = COPY[locale];
  const isRtl = locale === "ar" || locale === "fa";

  useEffect(() => {
    const segment = window.location.pathname.split("/")[1] ?? "";
    if (COPY[segment] && segment !== locale) {
      setLocale(segment);
    }
  }, [locale]);

  useEffect(() => {
    const apply = () => {
      document.title = `${copy.heading} | Cihangir Ev Yemekleri & Pide`;
      document.documentElement.lang = locale;
      document.documentElement.dir = isRtl ? "rtl" : "ltr";
    };
    apply();
    const timers = [300, 1000, 2500].map((ms) => setTimeout(apply, ms));
    return () => timers.forEach(clearTimeout);
  }, [copy.heading, locale, isRtl]);

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen bg-[#F6F1E7] text-[#253D2C] flex flex-col items-center justify-center p-6 text-center"
    >
      <div className="max-w-md w-full bg-[#FFFAF0] border-2 border-[#253D2C]/20 rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col items-center">
        <div className="w-20 h-20 rounded-2xl bg-[#F6F1E7] border border-[#253D2C]/24 flex items-center justify-center text-[#596752] mb-6 shadow-xs">
          <CookingPot size={44} />
        </div>

        <span className="text-4xl sm:text-5xl font-black text-[#596752] mb-2 font-mono">
          404
        </span>

        <h1
          className="text-xl sm:text-2xl font-black text-[#253D2C] mb-3"
          style={{ fontFamily: "var(--font-cairo)" }}
        >
          {copy.heading}
        </h1>

        <p className="text-xs sm:text-sm text-[#5F6B55] leading-relaxed mb-8">
          {copy.body}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link
            prefetch={false}
            href={`/${locale}`}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#FFFAF0] border border-[#253D2C]/30 text-[#253D2C] hover:bg-[#F6F1E7] font-bold text-xs sm:text-sm transition-all"
          >
            <Home size={16} />
            <span>{copy.home}</span>
          </Link>

          <Link
            prefetch={false}
            href={`/${locale}/menu`}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#354D37] hover:bg-[#293F30] text-white font-bold text-xs sm:text-sm transition-all shadow-md"
          >
            <Utensils size={16} />
            <span>{copy.menu}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
