"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import type { MenuCategory } from "@/data/menuData";
import FoodCard from "@/components/FoodCard";
import FeaturedDishesShowcase from "@/components/FeaturedDishesShowcase";
import MenuCategoryBar from "@/components/MenuCategoryBar";
import SmartFilters from "@/components/SmartFilters";
import dynamic from "next/dynamic";

const DishModal = dynamic(() => import("@/components/DishModal"), { ssr: false });
import { OttomanStar } from "@/components/BrandIcons";
import type { PublicDailyMenu, PublicOffer } from "@/lib/db/menu-loader";
import { useAppContext } from "@/context/AppContext";
import { DELIVERY_PAGE_CONTENT } from "@/data/subpagesContent";
import type { Locale } from "@/i18n/translations";

interface MenuClientProps {
  categories?: MenuCategory[];
  dailyMenu?: PublicDailyMenu | null;
  offers?: PublicOffer[];
}

export default function MenuClient({
  categories = [],
  dailyMenu = null,
  offers = [],
}: MenuClientProps) {
  // Use passed categories or fallback
  const activeCategories = categories ?? [];
  const { lang } = useAppContext();
  const activeLang = (lang || "tr") as Locale;
  const payment = DELIVERY_PAGE_CONTENT[activeLang] ?? DELIVERY_PAGE_CONTENT.tr;
  const ratingLabel: Record<string, string> = {
    tr: "Google Haritalar puanı 4.9, 772 yorum (10 Aralık 2026'da kontrol edildi)",
    en: "Google Maps rating 4.9 from 772 reviews (checked 10 December 2026)",
    ar: "تقييم خرائط Google هو 4.9 من 772 تقييماً (تم التحقق في 10 ديسمبر 2026)",
    ru: "Оценка в Google Maps 4,9 по 772 отзывам (проверено 10 декабря 2026 года)",
    fa: "امتیاز گوگل مپ ۴.۹ از ۷۷۲ نظر است (بررسی‌شده در ۱۰ دسامبر ۲۰۲۶)",
    fr: "Note Google Maps 4,9 sur 772 avis (vérifiée le 10 décembre 2026)",
    de: "Google Maps Bewertung 4,9 aus 772 Bewertungen (geprüft am 10. Dezember 2026)",
    it: "Valutazione Google Maps 4,9 con 772 recensioni (verificata il 10 dicembre 2026)",
    es: "Nota en Google Maps 4,9 con 772 reseñas (comprobada el 10 de diciembre de 2026)",
    zh: "Google Maps 评分 4.9，共 772 条评价（2026年12月10日核查）",
  };

  const initialCatId = activeCategories[0]?.id || "ana-yemekler";
  const [activeCategory, setActiveCategory] = useState(initialCatId);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const menuSectionRef = useRef<HTMLDivElement>(null);

  // Set of product IDs/slugs present in today's published Daily Menu
  const dailyProductIds = useMemo(() => {
    if (!dailyMenu || !dailyMenu.entries || dailyMenu.entries.length === 0) {
      return new Set<string>();
    }
    const set = new Set<string>();
    dailyMenu.entries.forEach((e) => {
      if (e.slug) set.add(e.slug);
      if (e.productId) set.add(e.productId);
    });
    return set;
  }, [dailyMenu]);

  const hasDailyMenu = dailyProductIds.size > 0;

  // If daily menu is absent/unpublished, reset daily filter if active
  useEffect(() => {
    if (!hasDailyMenu && activeFilter === "daily") {
      setActiveFilter(null);
    }
  }, [hasDailyMenu, activeFilter]);

  // If categories change or current category is not in list, keep a valid one
  useEffect(() => {
    if (!activeCategories.some((c) => c.id === activeCategory)) {
      setActiveCategory(activeCategories[0]?.id || "ana-yemekler");
    }
  }, [activeCategories, activeCategory]);

  const [selectedDishModal, setSelectedDishModal] = useState<any | null>(null);

  // Restore state from URL hash, query parameters, or sessionStorage
  useEffect(() => {
    let cleanId = "";
    let queryPart = "";

    // 1. Try URL hash first (#pideler?filter=daily)
    const hash = window.location.hash.slice(1);
    if (hash) {
      const parts = hash.split("?");
      cleanId = parts[0]?.trim() || "";
      queryPart = parts[1] || "";
    }

    // 2. Try URL search parameters (?category=pideler&filter=daily)
    if (!cleanId) {
      const searchParams = new URLSearchParams(window.location.search);
      const catQuery = searchParams.get("category");
      if (catQuery) cleanId = catQuery;
      if (!queryPart) {
        const filterQuery = searchParams.get("filter");
        if (filterQuery) queryPart = `filter=${filterQuery}`;
      }
    }

    // 3. Fallback to sessionStorage if empty
    if (!cleanId) {
      try {
        const savedCat = sessionStorage.getItem("cihangir_active_category");
        if (savedCat) cleanId = savedCat;
      } catch (_) {}
    }

    if (cleanId) {
      // Check if matches a category
      const matchedCat = activeCategories.find((c) => c.id === cleanId);
      if (matchedCat) {
        setActiveCategory(matchedCat.id);
      } else {
        // Check if matches a specific dish item ID
        for (const cat of activeCategories) {
          const matchedItem = cat.items.find((i) => i.id === cleanId);
          if (matchedItem) {
            setActiveCategory(cat.id);
            setSelectedDishModal(matchedItem);
            setTimeout(() => {
              const el = document.getElementById(cleanId);
              if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "center" });
              }
            }, 300);
            break;
          }
        }
      }
    }

    let resolvedFilter = "";
    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      const filter = params.get("filter");
      if (filter) resolvedFilter = filter;
    }

    if (!resolvedFilter) {
      try {
        const savedFilter = sessionStorage.getItem("cihangir_active_filter");
        if (savedFilter) resolvedFilter = savedFilter;
      } catch (_) {}
    }

    if (resolvedFilter) {
      if (resolvedFilter === "daily" && !hasDailyMenu) {
        // ignore daily filter if no published daily menu
      } else {
        setActiveFilter(resolvedFilter);
      }
    }
  }, [activeCategories, hasDailyMenu]);

  // Sync state to URL hash and sessionStorage
  useEffect(() => {
    const hash = activeFilter
      ? `${activeCategory}?filter=${activeFilter}`
      : activeCategory;
    const url = `${window.location.pathname}${window.location.search}#${hash}`;
    window.history.replaceState(null, "", url);

    try {
      sessionStorage.setItem("cihangir_active_category", activeCategory);
      if (activeFilter) {
        sessionStorage.setItem("cihangir_active_filter", activeFilter);
      } else {
        sessionStorage.removeItem("cihangir_active_filter");
      }
    } catch (_) {}
  }, [activeCategory, activeFilter]);

  const scrollToMenu = () => {
    menuSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCategorySelect = (catId: string) => {
    setActiveCategory(catId);
    document
      .getElementById(`menu-category-${catId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFilterSelect = (filter: string | null) => {
    setActiveFilter(filter);
    scrollToMenu();
  };

  const allItems = useMemo(
    () => activeCategories.flatMap((c) => c.items),
    [activeCategories]
  );

  return (
    <div className="pb-12 bg-[#F6F1E7] min-h-screen text-[#253D2C]">
      {/* Appetite-Inducing Featured Specials Showcase (Exact Kardesler Style) */}
      <FeaturedDishesShowcase items={allItems} />

      {/* Anchor for smooth scrolling */}
      <div ref={menuSectionRef} className="invisible h-0 w-0 -mt-20 pt-20" />

      {/* Sticky Category Tabs & Smart Filters (Exact Kardesler Style) */}
      <div className="sticky top-[64px] z-30 shadow-xs">
        <MenuCategoryBar
          categories={activeCategories}
          activeCategory={activeCategory}
          setActiveCategory={handleCategorySelect}
        />

        {/* Smart Filters with optional Bugünün Yemekleri filter */}
        <div className="bg-[#FFFAF0] border-b border-[#253D2C]/12 py-1">
          <div className="max-w-6xl mx-auto px-2.5 sm:px-5">
            <SmartFilters
              activeFilter={activeFilter}
              setActiveFilter={handleFilterSelect}
              hasDailyMenu={hasDailyMenu}
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-4">
        <div className="rounded-xl border border-[#253D2C]/15 bg-[#FFFAF0] px-4 py-3 text-xs sm:text-sm text-[#596752] flex flex-col gap-1">
          <p className="font-bold text-[#253D2C]">{ratingLabel[activeLang] ?? ratingLabel.tr}</p>
          <p><span className="font-bold text-[#253D2C]">{payment.paymentTitle}:</span> {payment.paymentText}</p>
        </div>
      </div>

      {/* Menu Items Grid: every category renders so pide, soups and manti
          are visible by scrolling and present in server HTML. */}
      <section className="max-w-6xl mx-auto px-3 sm:px-6 py-6 min-h-[60vh] bg-[#F6F1E7]">
        {activeCategories.map((category) => {
          const filteredItems = category.items.filter((item) => {
            if (!activeFilter || activeFilter === "all" || activeFilter === "tumu") {
              return true;
            }
            if (activeFilter === "daily") {
              return dailyProductIds.has(item.id);
            }
            return item.tags?.includes(activeFilter);
          });

          if (filteredItems.length === 0) return null;
          const categoryName =
            (category.category as any)?.[activeLang] || category.category.tr;
          return (
            <div
              key={category.id}
              id={`menu-category-${category.id}`}
              className="scroll-mt-44 mb-10"
            >
              <h2 className="text-lg sm:text-xl font-black text-[#253D2C] mb-3">
                {categoryName}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 animate-fadeIn">
                {filteredItems.map((item) => (
                  <FoodCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Auto-opened Dish Modal from URL Hash (e.g. #kara-lahana-dolmasi) */}
      {selectedDishModal && (
        <DishModal
          isOpen={Boolean(selectedDishModal)}
          setIsOpen={(open) => {
            if (!open) setSelectedDishModal(null);
          }}
          item={selectedDishModal}
        />
      )}
    </div>
  );
}
