/**
 * Small client-side label bundle: only the aria labels and two short
 * strings interactive components need, for all ten locales.
 * The full dictionaries stay server-side (see translations.ts) so the
 * browser never downloads every locale's page copy.
 */
export const SUPPORTED_LOCALES = [
  "tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh",
] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export interface ClientLabels {
  aria: Record<string, string>;
  addToCart: string;
  close: string;
  chefBadge: string;
  chefsChoice: string;
  vegBadge: string;
  viewDetails: string;
  outOfStock: string;
  unavailable: string;
}

const LABELS: Record<string, ClientLabels> = {
  "tr": {
    "aria": {
      "closeCart": "Sepeti kapat",
      "decreaseQuantity": "Adedi azalt",
      "increaseQuantity": "Adedi artır",
      "copyLink": "Bağlantıyı kopyala",
      "closeModal": "Pencereyi kapat",
      "viewFullscreen": "Tam ekran görüntüle",
      "scrollLeft": "Sola kaydır",
      "scrollRight": "Sağa kaydır",
      "share": "Paylaş",
      "navigationMenu": "Gezinme menüsü",
      "currency": "Para birimi",
      "language": "Dil",
      "interactiveSelection": "Etkileşimli yemek seçimi",
      "foodCategories": "Yemek kategorileri",
      "info": "Bilgi"
    },
    "addToCart": "Sepete Ekle",
    "close": "Kapat",
    "chefBadge": "Şef",
    "chefsChoice": "Şefin Seçimi",
    "vegBadge": "Vejetaryen",
    "viewDetails": "Detayları gör",
    "outOfStock": "Tükendi",
    "unavailable": "Şu an mevcut değil"
  },
  "en": {
    "aria": {
      "closeCart": "Close cart",
      "decreaseQuantity": "Decrease quantity",
      "increaseQuantity": "Increase quantity",
      "copyLink": "Copy link",
      "closeModal": "Close modal",
      "viewFullscreen": "View fullscreen",
      "scrollLeft": "Scroll left",
      "scrollRight": "Scroll right",
      "share": "Share",
      "navigationMenu": "Navigation Menu",
      "currency": "Currency",
      "language": "Language",
      "interactiveSelection": "Interactive dish selection",
      "foodCategories": "Food categories",
      "info": "Information"
    },
    "addToCart": "Add to Cart",
    "close": "Close",
    "chefBadge": "Chef",
    "chefsChoice": "Chef's Pick",
    "vegBadge": "Vegetarian",
    "viewDetails": "View full details",
    "outOfStock": "Out of Stock",
    "unavailable": "Currently unavailable"
  },
  "ar": {
    "aria": {
      "closeCart": "إغلاق السلة",
      "decreaseQuantity": "تقليل الكمية",
      "increaseQuantity": "زيادة الكمية",
      "copyLink": "نسخ الرابط",
      "closeModal": "إغلاق النافذة",
      "viewFullscreen": "عرض بملء الشاشة",
      "scrollLeft": "التمرير لليسار",
      "scrollRight": "التمرير لليمين",
      "share": "مشاركة",
      "navigationMenu": "قائمة التنقل",
      "currency": "العملة",
      "language": "اللغة",
      "interactiveSelection": "اختيار تفاعلي للأطباق",
      "foodCategories": "فئات الطعام",
      "info": "معلومات"
    },
    "addToCart": "أضف للسلة",
    "close": "إغلاق",
    "chefBadge": "مميز",
    "chefsChoice": "توصية الشيف",
    "vegBadge": "نباتي",
    "viewDetails": "عرض التفاصيل الكاملة",
    "outOfStock": "غير متوفر",
    "unavailable": "الطبق غير متوفر حالياً"
  },
  "ru": {
    "aria": {
      "closeCart": "Закрыть корзину",
      "decreaseQuantity": "Уменьшить количество",
      "increaseQuantity": "Увеличить количество",
      "copyLink": "Копировать ссылку",
      "closeModal": "Закрыть окно",
      "viewFullscreen": "Открыть на весь экран",
      "scrollLeft": "Прокрутить влево",
      "scrollRight": "Прокрутить вправо",
      "share": "Поделиться",
      "navigationMenu": "Меню навигации",
      "currency": "Валюта",
      "language": "Язык",
      "interactiveSelection": "Интерактивный выбор блюд",
      "foodCategories": "Категории блюд",
      "info": "Информация"
    },
    "addToCart": "В корзину",
    "close": "Закрыть",
    "chefBadge": "Шеф",
    "chefsChoice": "Выбор шефа",
    "vegBadge": "Вегетарианское",
    "viewDetails": "Подробнее",
    "outOfStock": "Закончилось",
    "unavailable": "Сейчас недоступно"
  },
  "fa": {
    "aria": {
      "closeCart": "بستن سبد خرید",
      "decreaseQuantity": "کم کردن تعداد",
      "increaseQuantity": "زیاد کردن تعداد",
      "copyLink": "کپی پیوند",
      "closeModal": "بستن پنجره",
      "viewFullscreen": "نمایش تمام‌صفحه",
      "scrollLeft": "پیمایش به چپ",
      "scrollRight": "پیمایش به راست",
      "share": "اشتراک‌گذاری",
      "navigationMenu": "منوی ناوبری",
      "currency": "ارز",
      "language": "زبان",
      "interactiveSelection": "انتخاب تعاملی غذا",
      "foodCategories": "دسته‌بندی غذاها",
      "info": "اطلاعات"
    },
    "addToCart": "افزودن به سبد",
    "close": "بستن",
    "chefBadge": "سرآشپز",
    "chefsChoice": "پیشنهاد سرآشپز",
    "vegBadge": "گیاهی",
    "viewDetails": "مشاهده جزئیات",
    "outOfStock": "تمام شده",
    "unavailable": "در حال حاضر موجود نیست"
  },
  "fr": {
    "aria": {
      "closeCart": "Fermer le panier",
      "decreaseQuantity": "Diminuer la quantité",
      "increaseQuantity": "Augmenter la quantité",
      "copyLink": "Copier le lien",
      "closeModal": "Fermer la fenêtre",
      "viewFullscreen": "Voir en plein écran",
      "scrollLeft": "Faire défiler à gauche",
      "scrollRight": "Faire défiler à droite",
      "share": "Partager",
      "navigationMenu": "Menu de navigation",
      "currency": "Devise",
      "language": "Langue",
      "interactiveSelection": "Sélection interactive des plats",
      "foodCategories": "Catégories de plats",
      "info": "Informations"
    },
    "addToCart": "Ajouter",
    "close": "Fermer",
    "chefBadge": "Chef",
    "chefsChoice": "Choix du Chef",
    "vegBadge": "Végétarien",
    "viewDetails": "Voir les détails",
    "outOfStock": "Épuisé",
    "unavailable": "Actuellement indisponible"
  },
  "de": {
    "aria": {
      "closeCart": "Warenkorb schließen",
      "decreaseQuantity": "Menge verringern",
      "increaseQuantity": "Menge erhöhen",
      "copyLink": "Link kopieren",
      "closeModal": "Fenster schließen",
      "viewFullscreen": "Im Vollbild ansehen",
      "scrollLeft": "Nach links scrollen",
      "scrollRight": "Nach rechts scrollen",
      "share": "Teilen",
      "navigationMenu": "Navigationsmenü",
      "currency": "Währung",
      "language": "Sprache",
      "interactiveSelection": "Interaktive Gerichteauswahl",
      "foodCategories": "Gerichtekategorien",
      "info": "Informationen"
    },
    "addToCart": "In den Warenkorb",
    "close": "Schließen",
    "chefBadge": "Chef",
    "chefsChoice": "Empfehlung des Küchenchefs",
    "vegBadge": "Vegetarisch",
    "viewDetails": "Details ansehen",
    "outOfStock": "Ausverkauft",
    "unavailable": "Derzeit nicht verfügbar"
  },
  "it": {
    "aria": {
      "closeCart": "Chiudi il carrello",
      "decreaseQuantity": "Diminuisci la quantità",
      "increaseQuantity": "Aumenta la quantità",
      "copyLink": "Copia il link",
      "closeModal": "Chiudi la finestra",
      "viewFullscreen": "Visualizza a schermo intero",
      "scrollLeft": "Scorri a sinistra",
      "scrollRight": "Scorri a destra",
      "share": "Condividi",
      "navigationMenu": "Menu di navigazione",
      "currency": "Valuta",
      "language": "Lingua",
      "interactiveSelection": "Selezione interattiva dei piatti",
      "foodCategories": "Categorie di piatti",
      "info": "Informazioni"
    },
    "addToCart": "Aggiungi al Carrello",
    "close": "Chiudi",
    "chefBadge": "Chef",
    "chefsChoice": "Selezione dello Chef",
    "vegBadge": "Vegetariano",
    "viewDetails": "Vedi dettagli",
    "outOfStock": "Esaurito",
    "unavailable": "Attualmente non disponibile"
  },
  "es": {
    "aria": {
      "closeCart": "Cerrar el carrito",
      "decreaseQuantity": "Reducir la cantidad",
      "increaseQuantity": "Aumentar la cantidad",
      "copyLink": "Copiar el enlace",
      "closeModal": "Cerrar la ventana",
      "viewFullscreen": "Ver en pantalla completa",
      "scrollLeft": "Desplazar a la izquierda",
      "scrollRight": "Desplazar a la derecha",
      "share": "Compartir",
      "navigationMenu": "Menú de navegación",
      "currency": "Moneda",
      "language": "Idioma",
      "interactiveSelection": "Selección interactiva de platos",
      "foodCategories": "Categorías de platos",
      "info": "Información"
    },
    "addToCart": "Añadir al Carrito",
    "close": "Cerrar",
    "chefBadge": "Chef",
    "chefsChoice": "Selección del Chef",
    "vegBadge": "Vegetariano",
    "viewDetails": "Ver detalles",
    "outOfStock": "Agotado",
    "unavailable": "No disponible ahora"
  },
  "zh": {
    "aria": {
      "closeCart": "关闭购物车",
      "decreaseQuantity": "减少数量",
      "increaseQuantity": "增加数量",
      "copyLink": "复制链接",
      "closeModal": "关闭窗口",
      "viewFullscreen": "全屏查看",
      "scrollLeft": "向左滚动",
      "scrollRight": "向右滚动",
      "share": "分享",
      "navigationMenu": "导航菜单",
      "currency": "货币",
      "language": "语言",
      "interactiveSelection": "互动选菜",
      "foodCategories": "菜品分类",
      "info": "信息"
    },
    "addToCart": "加入购物车",
    "close": "关闭",
    "chefBadge": "主厨",
    "chefsChoice": "主厨推荐",
    "vegBadge": "素食",
    "viewDetails": "查看详情",
    "outOfStock": "售罄",
    "unavailable": "目前不可用"
  }
};

export function clientLabels(locale: string): ClientLabels {
  return LABELS[locale] || LABELS.tr;
}
