import type { Locale } from "@/i18n/translations";

/** Added search-intent questions, merged into the visible FAQ list. */
export const INTENT_FAQ: Record<Locale, { q: string; a: string }[]> = {
  tr: [
    { q: "Cihangir'de ev yemeği yemek istiyorum, lokantanız nerede?", a: "Cihangir'de, Yeni Yuva Sokak No: 50/A adresindeyiz, Beyoğlu. Google Haritalar puanı 772 yorumla 4.9 (10 Aralık 2026'da kontrol edildi). Masada yemek ve gel-al paket yaptırma hizmeti verilir, kurye ile teslimat yoktur." },
    { q: "Gece geç saatte açık mısınız?", a: "Pazartesi ile Cumartesi arası 10.00 ile 01.00, Pazar günü 10.30 ile 00.00 arasında açığız. Geç saatte tencere yemeği veya fırından pide için telefonda sipariş verip gel-al yapabilirsiniz: +90 212 251 36 96." },
    { q: "İlk kez geliyorum, ne sipariş etmeliyim?", a: "Günün tencere yemeklerinden karnıyarık, kuru fasulye veya et sote iyi bir başlangıç olur. Pide tarafında kaşarlı pide ve kıymalı pide fırından sıcak çıkar. Az menü ile yarım porsiyon da isteyebilirsiniz." },
  ],
  en: [
    { q: "I want Turkish home cooking in Cihangir. Where is the restaurant?", a: "We are in Cihangir at Yeni Yuva Street No: 50/A, Beyoğlu. Our Google Maps rating is 4.9 from 772 reviews (checked 10 December 2026). Dine in or pick up a takeaway order at the counter; we do not deliver by courier." },
    { q: "Are you open late at night?", a: "Monday to Saturday from 10:00 to 01:00, and Sunday from 10:30 to 00:00. For a late stew or a fresh pide, order by phone and pick it up: +90 212 251 36 96." },
    { q: "It is my first visit. What should I order?", a: "From the daily pots, stuffed eggplant, white bean stew or beef sauté make a good start. On the pide side, cheese pide and minced meat pide come hot from the oven. Half portions are available as az menü." },
  ],
  ar: [
    { q: "أريد أكلاً بيتياً تركياً في جيهانغير، أين مطعمكم؟", a: "نحن في جيهانغير، شارع يني يوفا رقم 50/A في بيوغلو. تقييمنا على خرائط Google هو 4.9 من 772 تقييماً (تم التحقق في 10 ديسمبر 2026). تناول الطعام عندنا أو استلم طلبك سفري من الكاونتر، ولا يوجد توصيل بالمندوب." },
    { q: "هل تفتحون حتى وقت متأخر من الليل؟", a: "من الاثنين إلى السبت من 10:00 حتى 01:00، ويوم الأحد من 10:30 حتى 00:00. لوجبة متأخرة أو بيدة طازجة اتصل واطلب ثم استلم طلبك: +90 212 251 36 96." },
    { q: "هذه أول زيارة لي، ماذا أطلب؟", a: "من أطباق اليوم جرّب الباذنجان المحشي باللحم أو الفاصوليا البيضاء أو سوتيه اللحم. ومن البيدة، بيدة الجبن وبيدة اللحم المفروم تخرجان ساخنتين من الفرن. وتتوفر أنصاف الحصص باسم az menü." },
  ],
  de: [
    { q: "Ich suche türkische Hausmannskost in Cihangir. Wo ist das Restaurant?", a: "Wir sind in Cihangir, Yeni Yuva Straße Nr. 50/A, Beyoğlu. Unsere Google Maps Bewertung liegt bei 4,9 aus 772 Bewertungen (geprüft am 10. Dezember 2026). Essen im Lokal oder Abholung an der Theke; einen Lieferservice per Kurier gibt es nicht." },
    { q: "Haben Sie bis spät in die Nacht geöffnet?", a: "Montag bis Samstag von 10:00 bis 01:00 Uhr, sonntags von 10:30 bis 00:00 Uhr. Für ein spätes Tagesgericht oder frische Pide telefonisch bestellen und abholen: +90 212 251 36 96." },
    { q: "Ich bin zum ersten Mal da. Was soll ich bestellen?", a: "Aus den Tagesgerichten sind gefüllte Aubergine, weiße Bohnen oder Rindfleisch-Sauté ein guter Anfang. Bei der Pide kommen Käse-Pide und Hackfleisch-Pide heiß aus dem Ofen. Halbe Portionen gibt es als Az Menü." },
  ],
  fr: [
    { q: "Je cherche une cuisine maison turque à Cihangir. Où est le restaurant ?", a: "Nous sommes à Cihangir, rue Yeni Yuva n° 50/A, Beyoğlu. Notre note Google Maps est de 4,9 sur 772 avis (vérifiée le 10 décembre 2026). Sur place ou à emporter au comptoir ; pas de livraison par coursier." },
    { q: "Êtes-vous ouverts tard le soir ?", a: "Du lundi au samedi de 10h00 à 01h00, et le dimanche de 10h30 à 00h00. Pour un plat mijoté tardif ou une pide fraîche, commandez par téléphone et venez la chercher : +90 212 251 36 96." },
    { q: "C'est ma première visite. Que commander ?", a: "Parmi les plats du jour, l'aubergine farcie, les haricots blancs ou le bœuf sauté sont un bon début. Côté pide, la pide au fromage et la pide à la viande hachée sortent chaudes du four. Demi-portions possibles en az menü." },
  ],
  ru: [
    { q: "Ищу турецкую домашнюю кухню в Джихангире. Где ресторан?", a: "Мы в Джихангире, улица Ени Юва, дом 50/A, Бейоглу. Наша оценка в Google Maps 4,9 по 772 отзывам (проверено 10 декабря 2026 года). Можно поесть в зале или забрать заказ навынос; курьерской доставки нет." },
    { q: "Вы открыты допоздна?", a: "С понедельника по субботу с 10:00 до 01:00, в воскресенье с 10:30 до 00:00. Для позднего блюда дня или свежей пиде закажите по телефону и заберите: +90 212 251 36 96." },
    { q: "Я впервые у вас. Что заказать?", a: "Из блюд дня хороший старт: фаршированный баклажан, белая фасоль или соте из говядины. Из пиде сырная пиде и пиде с фаршем подаются горячими из печи. Есть половинные порции, az menü." },
  ],
  es: [
    { q: "Busco cocina casera turca en Cihangir. ¿Dónde está el restaurante?", a: "Estamos en Cihangir, calle Yeni Yuva n.º 50/A, Beyoğlu. Nuestra nota en Google Maps es 4,9 con 772 reseñas (comprobada el 10 de diciembre de 2026). Come en el local o recoge tu pedido para llevar; no hay entrega por mensajero." },
    { q: "¿Abren hasta tarde por la noche?", a: "De lunes a sábado de 10:00 a 01:00, y el domingo de 10:30 a 00:00. Para un guiso tardío o una pide recién hecha, pide por teléfono y recógelo: +90 212 251 36 96." },
    { q: "Es mi primera visita. ¿Qué pido?", a: "De los guisos del día, la berenjena rellena, las alubias blancas o el salteado de ternera son un buen comienzo. En pide, la de queso y la de carne picada salen calientes del horno. Hay medias raciones como az menü." },
  ],
  it: [
    { q: "Cerco cucina casalinga turca a Cihangir. Dove si trova il ristorante?", a: "Siamo a Cihangir, via Yeni Yuva n. 50/A, Beyoğlu. La nostra valutazione su Google Maps è 4,9 con 772 recensioni (verificata il 10 dicembre 2026). Mangia in sala o ritira l'asporto al banco; non consegniamo con corriere." },
    { q: "Siete aperti fino a tardi la sera?", a: "Dal lunedì al sabato dalle 10:00 all'01:00, la domenica dalle 10:30 alle 00:00. Per un piatto del giorno serale o una pide appena sfornata, ordina per telefono e ritira: +90 212 251 36 96." },
    { q: "È la mia prima visita. Cosa ordino?", a: "Tra i piatti del giorno, melanzana ripiena, fagioli bianchi o manzo saltato sono un buon inizio. Tra le pide, quella al formaggio e quella con carne macinata escono calde dal forno. Mezze porzioni disponibili come az menü." },
  ],
  zh: [
    { q: "我想在 Cihangir 吃土耳其家常菜，餐厅在哪里？", a: "我们在 Cihangir，Yeni Yuva 街 50/A 号，Beyoğlu 区。我们的 Google Maps 评分是 4.9，共 772 条评价（2026年12月10日核查）。可以堂食或到柜台打包自提；我们不提供外卖配送。" },
    { q: "你们营业到深夜吗？", a: "周一至周六 10:00 至 01:00，周日 10:30 至 00:00。想吃晚一点的炖菜或新鲜皮得，可以电话订餐后自提：+90 212 251 36 96。" },
    { q: "我第一次来，应该点什么？", a: "每日炖菜里，酿茄子、白豆炖菜或牛肉炒菜都是不错的开始。皮得方面，芝士皮得和肉末皮得都是现烤出炉。也可以点半份的 az menü。" },
  ],
  fa: [
    { q: "دنبال غذای خانگی ترکی در جیهانگیر هستم. رستوران کجاست؟", a: "ما در جیهانگیر، خیابان ینی یووا شماره 50/A در بیوغلو هستیم. امتیاز ما در گوگل مپ ۴.۹ از ۷۷۲ نظر است (بررسی‌شده در ۱۰ دسامبر ۲۰۲۶). در رستوران غذا بخورید یا سفارش را حضوری تحویل بگیرید؛ ارسال با پیک نداریم." },
    { q: "تا دیروقت شب باز هستید؟", a: "دوشنبه تا شنبه از ۱۰:۰۰ تا ۰۱:۰۰ و یکشنبه از ۱۰:۳۰ تا ۰۰:۰۰. برای خوراک دیرهنگام یا پیده تازه تلفنی سفارش دهید و حضوری تحویل بگیرید: +90 212 251 36 96." },
    { q: "بار اولم است می‌آیم. چه سفارش بدهم؟", a: "از خوراک‌های روز، بادمجان شکم‌پر، لوبیای سفید یا خوراک گوشت شروع خوبی است. در پیده‌ها، پیده پنیری و پیده گوشت چرخ‌کرده داغ از تنور می‌آیند. نیم‌پرس هم با نام az menü هست." },
  ],
};
