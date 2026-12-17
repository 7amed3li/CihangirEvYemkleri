import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary, SUPPORTED_LOCALES, Locale } from "@/i18n/translations";
import { PAGES_META } from "@/data/pagesContent";
import { RESTAURANT_CONFIG } from "@/data/restaurantConfig";

export async function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = PAGES_META.privacy[locale as Locale] || PAGES_META.privacy.tr;
  return buildPageMetadata({
    locale,
    path: "/privacy",
    title: meta.title,
    description: meta.description,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const isRtl = locale === "ar" || locale === "fa";

  const trText = {
    badge: "Kişisel Verilerin Korunması",
    title: "Gizlilik ve Çerez Politikası",
    notice: "Cihangir Ev Yemekleri & Pide olarak misafirlerimizin gizliliğine ve kişisel verilerinin korunmasına özen göstermekteyiz. Bu bilgilendirme 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında hazırlanmıştır.",
    sec1Title: "1. İşlenen Bilgiler",
    sec1Body: "Masada yemek ve tezgahtan gel-al hizmeti veriyoruz; kurye ile teslimat yapmıyoruz ve teslimat adresi istemiyoruz. Telefonla gel-al siparişi veya bilgi talebi için yalnızca siparişinizi hazırlayıp teslim etmek için gerekli ad ve telefon numarası işlenebilir. Sitemiz kredi kartı numarası veya banka şifresi toplamaz.",
    sec2Title: "2. Çerezler ve Tercihler",
    sec2Body: "Web sitemiz dil, para birimi ve tepsi içeriklerini tarayıcınızda hatırlamak amacıyla yerel depolama (LocalStorage) kullanır. Bu veriler üçüncü şahıslarla paylaşılmaz. Ziyaretleri ölçmek için Vercel Analytics kullanılır.",
    sec3Title: "3. İletişim ve Haklarınız",
    sec3Body: `İletişim: ${RESTAURANT_CONFIG.name}, ${RESTAURANT_CONFIG.address.fullText}, ${RESTAURANT_CONFIG.phone.display}. KVKK kapsamındaki kişisel verilerinizle ilgili soru ve talepleriniz için doğrudan restoranımızla iletişime geçebilirsiniz.`,
  };
  const PRIVACY_TEXT: Record<string, typeof trText> = {
    tr: trText,
    en: {
      badge: "Personal Data and Privacy",
      title: "Privacy and Cookie Policy",
      notice: "Cihangir Ev Yemekleri & Pide takes care to protect the privacy and personal data of our guests. This notice is prepared under Turkish Personal Data Protection Law No. 6698 (KVKK).",
      sec1Title: "1. Data we process",
      sec1Body: "We serve dine-in and counter pickup only; we do not deliver by courier and we do not ask for a delivery address. For a phone pickup order or an enquiry we may process only the name and phone number needed to prepare and hand over your order. We do not collect card numbers or bank passwords on this website.",
      sec2Title: "2. Cookies and preferences",
      sec2Body: "Our website uses local storage in your browser to remember language, currency and tray contents. This data is not shared with third parties. Vercel Analytics is used to measure visits.",
      sec3Title: "3. Contact and your rights",
      sec3Body: `Contact: ${RESTAURANT_CONFIG.name}, ${RESTAURANT_CONFIG.address.fullText}, ${RESTAURANT_CONFIG.phone.display}. For questions or requests about your personal data under KVKK, contact the restaurant directly.`,
    },
    ar: {
      badge: "حماية البيانات والخصوصية",
      title: "سياسة الخصوصية وملفات تعريف الارتباط",
      notice: "يهتم مطعم جيهانغير بحماية خصوصية ضيوفه وبياناتهم الشخصية. أعد هذا الإشعار وفق قانون حماية البيانات الشخصية التركي رقم 6698 (KVKK).",
      sec1Title: "1. البيانات التي نعالجها",
      sec1Body: "نقدم الأكل داخل المطعم والاستلام من الكاونتر فقط، ولا نوصل بالمندوب ولا نطلب عنوان توصيل. لطلب الاستلام الهاتفي أو الاستفسار قد نعالج الاسم ورقم الهاتف اللازمين فقط لتحضير طلبك وتسليمه لك. لا نجمع أرقام بطاقات أو كلمات سر مصرفية على هذا الموقع.",
      sec2Title: "2. ملفات تعريف الارتباط والتفضيلات",
      sec2Body: "يستخدم موقعنا التخزين المحلي في متصفحك لحفظ اللغة والعملة ومحتويات الصينية. لا تتم مشاركة هذه البيانات مع أطراف ثالثة. نستخدم Vercel Analytics لقياس الزيارات.",
      sec3Title: "3. التواصل وحقوقك",
      sec3Body: `التواصل: ${RESTAURANT_CONFIG.name}، ${RESTAURANT_CONFIG.address.fullText}، ${RESTAURANT_CONFIG.phone.display}. للأسئلة أو الطلبات المتعلقة ببياناتك الشخصية وفق KVKK تواصل مع المطعم مباشرة.`,
    },
    ru: {
      badge: "Персональные данные и конфиденциальность",
      title: "Политика конфиденциальности и файлов cookie",
      notice: "Cihangir Ev Yemekleri & Pide заботится о конфиденциальности и персональных данных гостей. Это уведомление подготовлено по турецкому закону о защите персональных данных № 6698 (KVKK).",
      sec1Title: "1. Какие данные мы обрабатываем",
      sec1Body: "Мы обслуживаем только в зале и на вынос с выдачей у стойки; курьерской доставки нет, и адрес доставки мы не запрашиваем. Для телефонного заказа навынос или обращения мы можем обрабатывать только имя и номер телефона, нужные для приготовления и выдачи заказа. Номера карт и банковские пароли на этом сайте мы не собираем.",
      sec2Title: "2. Файлы cookie и настройки",
      sec2Body: "Наш сайт использует локальное хранилище браузера, чтобы помнить язык, валюту и содержимое подноса. Эти данные не передаются третьим лицам. Для измерения посещений используется Vercel Analytics.",
      sec3Title: "3. Контакт и ваши права",
      sec3Body: `Контакт: ${RESTAURANT_CONFIG.name}, ${RESTAURANT_CONFIG.address.fullText}, ${RESTAURANT_CONFIG.phone.display}. По вопросам о ваших персональных данных по KVKK обращайтесь напрямую в ресторан.`,
    },
    fa: {
      badge: "حفاظت از داده‌ها و حریم خصوصی",
      title: "سیاست حریم خصوصی و کوکی‌ها",
      notice: "رستوران جیهانگیر از حریم خصوصی و داده‌های شخصی مهمانان خود مراقبت می‌کند. این اطلاعیه بر اساس قانون حفاظت از داده‌های شخصی ترکیه شماره ۶۶۹۸ (KVKK) تهیه شده است.",
      sec1Title: "۱. داده‌هایی که پردازش می‌کنیم",
      sec1Body: "فقط در سالن و تحویل حضوری از پیشخوان خدمت می‌دهیم؛ ارسال با پیک نداریم و نشانی تحویل نمی‌خواهیم. برای سفارش تلفنی بیرون‌بر یا پرسش، فقط نام و شماره تلفن لازم برای آماده‌سازی و تحویل سفارش را پردازش می‌کنیم. شماره کارت یا رمز بانکی در این وب‌سایت جمع‌آوری نمی‌شود.",
      sec2Title: "۲. کوکی‌ها و ترجیحات",
      sec2Body: "وب‌سایت ما از حافظه محلی مرورگر شما برای به خاطر سپردن زبان، ارز و محتویات سینی استفاده می‌کند. این داده‌ها با اشخاص ثالث به اشتراک گذاشته نمی‌شود. برای سنجش بازدیدها از Vercel Analytics استفاده می‌شود.",
      sec3Title: "۳. تماس و حقوق شما",
      sec3Body: `تماس: ${RESTAURANT_CONFIG.name}، ${RESTAURANT_CONFIG.address.fullText}، ${RESTAURANT_CONFIG.phone.display}. برای پرسش یا درخواست درباره داده‌های شخصی خود طبق KVKK مستقیم با رستوران تماس بگیرید.`,
    },
    fr: {
      badge: "Données personnelles et confidentialité",
      title: "Politique de confidentialité et cookies",
      notice: "Cihangir Ev Yemekleri & Pide veille à la confidentialité et aux données personnelles de ses clients. Cet avis est préparé selon la loi turque n° 6698 sur la protection des données personnelles (KVKK).",
      sec1Title: "1. Données que nous traitons",
      sec1Body: "Nous servons uniquement sur place et à emporter au comptoir ; nous ne livrons pas par coursier et nous ne demandons pas d'adresse de livraison. Pour une commande à emporter par téléphone ou une demande, nous pouvons traiter seulement le nom et le numéro de téléphone nécessaires pour préparer et remettre votre commande. Nous ne collectons ni numéros de carte ni mots de passe bancaires sur ce site.",
      sec2Title: "2. Cookies et préférences",
      sec2Body: "Notre site utilise le stockage local de votre navigateur pour mémoriser la langue, la devise et le contenu du plateau. Ces données ne sont pas partagées avec des tiers. Vercel Analytics sert à mesurer les visites.",
      sec3Title: "3. Contact et vos droits",
      sec3Body: `Contact : ${RESTAURANT_CONFIG.name}, ${RESTAURANT_CONFIG.address.fullText}, ${RESTAURANT_CONFIG.phone.display}. Pour toute question sur vos données personnelles selon la KVKK, contactez directement le restaurant.`,
    },
    de: {
      badge: "Personenbezogene Daten und Datenschutz",
      title: "Datenschutz- und Cookie-Richtlinie",
      notice: "Cihangir Ev Yemekleri & Pide achtet auf die Privatsphäre und die personenbezogenen Daten unserer Gäste. Dieser Hinweis folgt dem türkischen Datenschutzgesetz Nr. 6698 (KVKK).",
      sec1Title: "1. Daten, die wir verarbeiten",
      sec1Body: "Wir bieten nur Speisen vor Ort und Abholung an der Theke an; wir liefern nicht per Kurier und fragen keine Lieferadresse ab. Für eine telefonische Abholbestellung oder Anfrage verarbeiten wir nur Name und Telefonnummer, die zum Zubereiten und Übergeben Ihrer Bestellung nötig sind. Kartennummern oder Bankpasswörter sammeln wir auf dieser Website nicht.",
      sec2Title: "2. Cookies und Einstellungen",
      sec2Body: "Unsere Website nutzt den lokalen Speicher Ihres Browsers für Sprache, Währung und Tablettinhalt. Diese Daten werden nicht an Dritte weitergegeben. Vercel Analytics misst die Besuche.",
      sec3Title: "3. Kontakt und Ihre Rechte",
      sec3Body: `Kontakt: ${RESTAURANT_CONFIG.name}, ${RESTAURANT_CONFIG.address.fullText}, ${RESTAURANT_CONFIG.phone.display}. Bei Fragen zu Ihren personenbezogenen Daten nach KVKK wenden Sie sich direkt an das Restaurant.`,
    },
    it: {
      badge: "Dati personali e privacy",
      title: "Informativa privacy e cookie",
      notice: "Cihangir Ev Yemekleri & Pide tutela la privacy e i dati personali dei suoi ospiti. Questa informativa segue la legge turca n. 6698 sulla protezione dei dati personali (KVKK).",
      sec1Title: "1. Dati che trattiamo",
      sec1Body: "Serviamo solo al tavolo e da asporto al banco; non consegniamo con corriere e non chiediamo un indirizzo di consegna. Per un ordine telefonico da ritirare o una richiesta possiamo trattare solo nome e numero di telefono necessari per preparare e consegnare l'ordine. Non raccogliamo numeri di carta o password bancarie su questo sito.",
      sec2Title: "2. Cookie e preferenze",
      sec2Body: "Il nostro sito usa la memoria locale del browser per ricordare lingua, valuta e contenuto del vassoio. Questi dati non vengono condivisi con terzi. Vercel Analytics misura le visite.",
      sec3Title: "3. Contatto e tuoi diritti",
      sec3Body: `Contatto: ${RESTAURANT_CONFIG.name}, ${RESTAURANT_CONFIG.address.fullText}, ${RESTAURANT_CONFIG.phone.display}. Per domande sui tuoi dati personali secondo la KVKK contatta direttamente il ristorante.`,
    },
    es: {
      badge: "Datos personales y privacidad",
      title: "Política de privacidad y cookies",
      notice: "Cihangir Ev Yemekleri & Pide cuida la privacidad y los datos personales de sus clientes. Este aviso sigue la ley turca n.º 6698 de protección de datos personales (KVKK).",
      sec1Title: "1. Datos que tratamos",
      sec1Body: "Servimos solo en el local y para recoger en el mostrador; no entregamos con mensajero y no pedimos dirección de entrega. Para un pedido telefónico para recoger o una consulta podemos tratar solo el nombre y el teléfono necesarios para preparar y entregar tu pedido. No recogemos números de tarjeta ni contraseñas bancarias en este sitio.",
      sec2Title: "2. Cookies y preferencias",
      sec2Body: "Nuestro sitio usa el almacenamiento local de tu navegador para recordar idioma, moneda y contenido de la bandeja. Estos datos no se comparten con terceros. Vercel Analytics mide las visitas.",
      sec3Title: "3. Contacto y tus derechos",
      sec3Body: `Contacto: ${RESTAURANT_CONFIG.name}, ${RESTAURANT_CONFIG.address.fullText}, ${RESTAURANT_CONFIG.phone.display}. Para preguntas sobre tus datos personales según la KVKK contacta directamente con el restaurante.`,
    },
    zh: {
      badge: "个人数据与隐私",
      title: "隐私与 Cookie 政策",
      notice: "Cihangir Ev Yemekleri & Pide 重视客人的隐私和个人数据。本说明依据土耳其第 6698 号个人数据保护法（KVKK）制定。",
      sec1Title: "1. 我们处理的数据",
      sec1Body: "我们只提供堂食和柜台打包自取；不提供骑手配送，也不要求提供配送地址。电话自取订单或咨询时，我们只处理准备和交付订单所需的姓名和电话号码。本网站不收集银行卡号或银行密码。",
      sec2Title: "2. Cookie 与偏好",
      sec2Body: "我们的网站使用浏览器本地存储记住语言、货币和托盘内容。这些数据不会与第三方共享。我们使用 Vercel Analytics 统计访问。",
      sec3Title: "3. 联系方式与您的权利",
      sec3Body: `联系方式：${RESTAURANT_CONFIG.name}，${RESTAURANT_CONFIG.address.fullText}，${RESTAURANT_CONFIG.phone.display}。如对 KVKK 下的个人数据有疑问，请直接联系餐厅。`,
    },
  };
  const t = PRIVACY_TEXT[locale] ?? trText;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7]" dir={isRtl ? "rtl" : "ltr"}>
      <Header locale={locale} />

      <main className="flex-1 py-10 sm:py-16 px-4">
        <div className="max-w-3xl mx-auto space-y-6 text-start">
          <div className="text-center space-y-2 mb-8">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#253D2C]/7 text-[#596752] border border-[#253D2C]/17">
              {t.badge}
            </span>
            <h1
              className="text-2xl sm:text-3xl font-black text-[#253D2C]"
              style={{ fontFamily: "var(--font-cairo)" }}
            >
              {t.title}
            </h1>
            <p className="text-xs text-[#5F6B55]">
              {RESTAURANT_CONFIG.name} · {RESTAURANT_CONFIG.phone.display}
            </p>
          </div>

          <div className="bg-[#FFFAF0] border border-[#253D2C]/14 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs leading-relaxed text-xs sm:text-sm text-[#596752]">
            <p className="font-medium text-[#253D2C]">{t.notice}</p>

            <div>
              <h2 className="text-base font-bold text-[#253D2C] mb-2">{t.sec1Title}</h2>
              <p>{t.sec1Body}</p>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#253D2C] mb-2">{t.sec2Title}</h2>
              <p>{t.sec2Body}</p>
            </div>

            <div>
              <h2 className="text-base font-bold text-[#253D2C] mb-2">{t.sec3Title}</h2>
              <p>{t.sec3Body}</p>
            </div>
          </div>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
