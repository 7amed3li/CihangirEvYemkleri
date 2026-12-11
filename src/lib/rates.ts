export const LEGAL_CURRENCY_DISCLAIMER = {
  tr: "Menüdeki tüm döviz karşılıkları yalnızca anlık yaklaşık bilgilendirme amaçlıdır. Yasal ve bağlayıcı hesaplama masada sadece Türk Lirası (₺) üzerinden tahsil edilir.",
  en: "All foreign currency amounts are purely approximate indicative estimates. Legally binding bills and payments are settled strictly in Turkish Lira (₺).",
  ar: "جميع الأسعار بالعملات الأجنبية هي أسعار تقريبية إرشادية فقط. الحساب الرسمي والملزم قانونياً يُدفع حصراً بالليرة التركية (₺) في المطعم.",
  ru: "Все цены в иностранной валюте являются ориентировочными. Официальный и юридически обязательный расчет производится строго в турецких лирах (₺).",
};

export const DEFAULT_FALLBACK_RATES = {
  rates: {
    TRY: { symbol: "₺", rate: 1 },
    USD: { symbol: "$", rate: 0.0201 },
    EUR: { symbol: "€", rate: 0.018 },
    GBP: { symbol: "£", rate: 0.0151 },
    RUB: { symbol: "₽", rate: 1.62 },
    SAR: { symbol: "ر.س", rate: 0.0752 },
  },
  source: "fallback",
  isLive: false,
  disclaimer: LEGAL_CURRENCY_DISCLAIMER,
};
