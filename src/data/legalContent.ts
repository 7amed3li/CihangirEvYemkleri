import type { Locale } from "@/i18n/translations";

export interface LegalPageContent {
  badge: string;
  title: string;
  notice: string;
  sections: Array<{ title: string; body: string }>;
}

export const TERMS_CONTENT: Record<Locale, LegalPageContent> = {
  tr: {
    badge: "Kullanım ve Hizmet Şartları",
    title: "Web Sitesi Kullanım Koşulları",
    notice: "Bu koşullar, Cihangir Ev Yemekleri & Pide sitesinde menüyü inceleme, restoranda yeme ve gel-al siparişi için telefonla iletişim süreçlerini kapsar.",
    sections: [
      { title: "1. Hizmetin Niteliği", body: "Site günlük tencere yemeklerini, pide çeşitlerini ve Türk lirası fiyatlarını tanıtır. Siparişler telefonla alınır; restoranda yenebilir veya gel-al olarak restorandan teslim alınır. Kuryeyle adrese teslimat yapılmaz ve site üzerinden çevrimiçi kart tahsilatı alınmaz." },
      { title: "2. Fiyatlar ve Günlük Stok", body: "Yemekler her gün taze hazırlandığı için bazı çeşitler gün içinde tükenebilir. Geçerli fiyat, sipariş sırasında restoranın teyit ettiği Türk lirası fiyatıdır. Başka para birimleriyle gösterilen tutarlar yalnızca yaklaşık bilgilendirmedir." },
      { title: "3. Fikri Mülkiyet", body: "Sitedeki yemek fotoğrafları, menü metinleri ve tasarım öğeleri Cihangir Ev Yemekleri & Pide işletmesine aittir; izinsiz ticari kullanımda kullanılamaz." },
    ],
  },
  en: {
    badge: "Terms of Use and Service",
    title: "Website Terms of Use",
    notice: "These terms cover browsing the Cihangir Ev Yemekleri & Pide menu and contacting the restaurant by phone for dine-in or pickup.",
    sections: [
      { title: "1. Nature of the Service", body: "The website presents the daily pot dishes, pide varieties and prices in Turkish lira. Orders are placed by phone and are either served in the dining room or collected from the restaurant. There is no courier delivery to an address, and no online card payment is taken through this website." },
      { title: "2. Prices and Daily Availability", body: "Dishes are prepared fresh each day, so some items may sell out before closing. The binding price is the Turkish lira price confirmed by the restaurant when you order. Amounts shown in other currencies are approximate guidance only." },
      { title: "3. Intellectual Property", body: "The food photographs, menu text and design elements on this website belong to Cihangir Ev Yemekleri & Pide and may not be used commercially without permission." },
    ],
  },
  ar: {
    badge: "شروط الاستخدام والخدمة",
    title: "شروط استخدام الموقع",
    notice: "تنظم هذه الشروط تصفح قائمة مطعم جيهانغير للمطبخ البيتي والبيدة والتواصل هاتفيًا لتناول الطعام في المطعم أو الاستلام منه.",
    sections: [
      { title: "1. طبيعة الخدمة", body: "يعرض الموقع أطباق اليوم وأنواع البيدة والأسعار بالليرة التركية. يتم الطلب بالهاتف، ويُقدَّم الطعام في صالة المطعم أو يُستلم منه مباشرة. لا توجد خدمة توصيل إلى العنوان، ولا يتم تحصيل أي دفع بالبطاقة عبر الموقع." },
      { title: "2. الأسعار وتوافر الأطباق", body: "تُحضَّر الأطباق طازجة كل يوم، لذلك قد ينفد بعضها قبل الإغلاق. السعر الملزم هو السعر بالليرة التركية الذي يؤكده المطعم عند الطلب، وأي مبلغ بعملة أخرى تقريبي للاسترشاد فقط." },
      { title: "3. الملكية الفكرية", body: "صور الأطباق ونصوص القائمة وعناصر التصميم في هذا الموقع ملك لمطعم جيهانغير للمطبخ البيتي والبيدة، ولا يجوز استخدامها تجاريًا دون إذن." },
    ],
  },
  ru: {
    badge: "Условия использования и обслуживания",
    title: "Условия использования сайта",
    notice: "Эти условия регулируют просмотр меню Cihangir Ev Yemekleri & Pide и телефонный заказ для еды в ресторане или самовывоза.",
    sections: [
      { title: "1. Характер услуги", body: "Сайт представляет блюда дня, виды пиде и цены в турецких лирах. Заказ принимается по телефону: блюдо подают в зале либо выдают для самовывоза из ресторана. Доставки курьером по адресу нет, онлайн-оплата картой на сайте не принимается." },
      { title: "2. Цены и наличие блюд", body: "Блюда готовят свежими каждый день, поэтому некоторые позиции могут закончиться до закрытия. Обязательной является цена в турецких лирах, подтверждённая рестораном при заказе. Суммы в других валютах указаны только ориентировочно." },
      { title: "3. Интеллектуальная собственность", body: "Фотографии блюд, тексты меню и элементы дизайна на сайте принадлежат Cihangir Ev Yemekleri & Pide и не могут использоваться в коммерческих целях без разрешения." },
    ],
  },
  fa: {
    badge: "شرایط استفاده و خدمات",
    title: "شرایط استفاده از وب‌سایت",
    notice: "این شرایط مشاهده منوی Cihangir Ev Yemekleri & Pide و تماس تلفنی برای صرف غذا در رستوران یا تحویل حضوری را پوشش می‌دهد.",
    sections: [
      { title: "۱. ماهیت خدمات", body: "وب‌سایت خوراک‌های روزانه، انواع پیده و قیمت‌ها را به لیر ترکیه معرفی می‌کند. سفارش تلفنی ثبت می‌شود و غذا در سالن سرو یا از رستوران تحویل گرفته می‌شود. ارسال با پیک به نشانی انجام نمی‌شود و پرداخت آنلاین با کارت در وب‌سایت وجود ندارد." },
      { title: "۲. قیمت و موجودی روزانه", body: "غذاها هر روز تازه آماده می‌شوند و ممکن است برخی پیش از پایان ساعت کاری تمام شوند. قیمت معتبر، مبلغ لیر ترکیه است که رستوران هنگام سفارش تأیید می‌کند. مبالغ ارزهای دیگر فقط تقریبی و برای راهنمایی است." },
      { title: "۳. مالکیت فکری", body: "عکس غذاها، متن منو و عناصر طراحی وب‌سایت متعلق به Cihangir Ev Yemekleri & Pide است و استفاده تجاری از آن‌ها بدون اجازه مجاز نیست." },
    ],
  },
  fr: {
    badge: "Conditions d’utilisation et de service",
    title: "Conditions d’utilisation du site",
    notice: "Ces conditions encadrent la consultation du menu de Cihangir Ev Yemekleri & Pide et la commande par téléphone, sur place ou à emporter.",
    sections: [
      { title: "1. Nature du service", body: "Le site présente les plats du jour, les variétés de pide et les prix en livres turques. Les commandes se font par téléphone, pour manger en salle ou retirer les plats au restaurant. Il n’y a pas de livraison par coursier à une adresse et aucun paiement par carte en ligne n’est encaissé sur ce site." },
      { title: "2. Prix et disponibilité du jour", body: "Les plats sont préparés frais chaque jour et certains peuvent être épuisés avant la fermeture. Le prix applicable est le prix en livres turques confirmé par le restaurant lors de la commande. Les montants dans d’autres devises sont seulement indicatifs." },
      { title: "3. Propriété intellectuelle", body: "Les photos des plats, les textes du menu et les éléments de design du site appartiennent à Cihangir Ev Yemekleri & Pide et ne peuvent pas être utilisés à des fins commerciales sans autorisation." },
    ],
  },
  de: {
    badge: "Nutzungs- und Servicebedingungen",
    title: "Nutzungsbedingungen der Website",
    notice: "Diese Bedingungen gelten für das Ansehen der Speisekarte von Cihangir Ev Yemekleri & Pide und für telefonische Bestellungen zum Essen im Restaurant oder zur Abholung.",
    sections: [
      { title: "1. Art der Leistung", body: "Die Website zeigt die Tagesgerichte, Pide-Sorten und Preise in Türkischen Lira. Bestellungen erfolgen telefonisch und werden im Gastraum serviert oder im Restaurant abgeholt. Eine Kurierlieferung an eine Adresse gibt es nicht, und auf dieser Website wird keine Online-Kartenzahlung entgegengenommen." },
      { title: "2. Preise und Tagesverfügbarkeit", body: "Die Gerichte werden täglich frisch zubereitet, daher können einzelne Speisen vor dem Schließen ausverkauft sein. Verbindlich ist der Preis in Türkischen Lira, den das Restaurant bei der Bestellung bestätigt. Beträge in anderen Währungen dienen nur als ungefähre Orientierung." },
      { title: "3. Geistiges Eigentum", body: "Die Speisenfotos, Menütexte und Gestaltungselemente dieser Website gehören Cihangir Ev Yemekleri & Pide und dürfen ohne Erlaubnis nicht kommerziell verwendet werden." },
    ],
  },
  it: {
    badge: "Termini di utilizzo e servizio",
    title: "Termini di utilizzo del sito",
    notice: "Questi termini riguardano la consultazione del menu di Cihangir Ev Yemekleri & Pide e l’ordine telefonico per mangiare in sala o ritirare al ristorante.",
    sections: [
      { title: "1. Natura del servizio", body: "Il sito presenta i piatti del giorno, le varietà di pide e i prezzi in lire turche. Gli ordini si fanno per telefono e vengono serviti in sala oppure ritirati direttamente al ristorante. Non è prevista consegna tramite corriere a un indirizzo e sul sito non viene accettato alcun pagamento online con carta." },
      { title: "2. Prezzi e disponibilità giornaliera", body: "I piatti sono preparati freschi ogni giorno, quindi alcuni possono esaurirsi prima della chiusura. Il prezzo valido è quello in lire turche confermato dal ristorante al momento dell’ordine. Gli importi in altre valute sono soltanto indicativi." },
      { title: "3. Proprietà intellettuale", body: "Le fotografie dei piatti, i testi del menu e gli elementi grafici del sito appartengono a Cihangir Ev Yemekleri & Pide e non possono essere usati commercialmente senza autorizzazione." },
    ],
  },
  es: {
    badge: "Condiciones de uso y servicio",
    title: "Condiciones de uso del sitio web",
    notice: "Estas condiciones regulan la consulta del menú de Cihangir Ev Yemekleri & Pide y el pedido por teléfono para comer en el restaurante o recogerlo allí.",
    sections: [
      { title: "1. Naturaleza del servicio", body: "El sitio presenta los platos del día, las variedades de pide y los precios en liras turcas. Los pedidos se hacen por teléfono y se sirven en el comedor o se recogen en el restaurante. No hay entrega con mensajero a una dirección ni se acepta pago en línea con tarjeta en este sitio." },
      { title: "2. Precios y disponibilidad diaria", body: "Los platos se preparan frescos cada día, por lo que algunos pueden agotarse antes del cierre. El precio válido es el precio en liras turcas confirmado por el restaurante al hacer el pedido. Los importes en otras monedas son solo orientativos." },
      { title: "3. Propiedad intelectual", body: "Las fotografías de los platos, los textos del menú y los elementos de diseño del sitio pertenecen a Cihangir Ev Yemekleri & Pide y no pueden usarse comercialmente sin autorización." },
    ],
  },
  zh: {
    badge: "使用与服务条款",
    title: "网站使用条款",
    notice: "本条款适用于浏览 Cihangir Ev Yemekleri & Pide 菜单，以及致电预订堂食或到店自提。",
    sections: [
      { title: "1. 服务性质", body: "本网站展示每日炖菜、皮得种类及土耳其里拉价格。订餐通过电话完成，餐品在餐厅内享用或到店自提。本餐厅不提供快递送餐到地址服务，本网站也不收取在线银行卡付款。" },
      { title: "2. 价格与当日供应", body: "菜品每日新鲜制作，部分菜品可能在打烊前售完。有效价格为订餐时餐厅确认的土耳其里拉价格，其他货币金额仅供参考。" },
      { title: "3. 知识产权", body: "本网站的菜品照片、菜单文字和设计元素归 Cihangir Ev Yemekleri & Pide 所有，未经许可不得用于商业用途。" },
    ],
  },
};

export const CANCELLATION_CONTENT: Record<Locale, LegalPageContent> = {
  tr: {
    badge: "İptal ve İade Koşulları",
    title: "Sipariş İptal ve Değişiklik Şartları",
    notice: "Yemekler ve pideler sipariş onaylandıktan sonra taze hazırlanır. Restoranda yeme ve gel-al siparişlerinde iptal ve değişiklik süreci aşağıdadır.",
    sections: [
      { title: "1. Hazırlık Başlamadan İptal", body: "Siparişinizi hazırlık veya paketleme başlamadan önce doğrudan telefonla arayarak değiştirebilir ya da iptal edebilirsiniz. Hazırlığı tamamlanan veya size teslim edilen sipariş iptal edilemez." },
      { title: "2. Yanlış veya Eksik Ürün", body: "Teslim aldığınız siparişte bir hata ya da eksik fark ederseniz lütfen hemen telefonla restorana bildirin. Ekip, doğru ürünün hazırlanması veya durumun düzeltilmesi için sizinle görüşür." },
      { title: "3. İletişim", body: "İptal, değişiklik veya siparişinizle ilgili sorular için restoranı doğrudan arayın: {phone}. Kuryeyle adrese teslimat yapılmaz; sipariş restoranda yenir veya gel-al olarak teslim alınır." },
    ],
  },
  en: {
    badge: "Cancellation and Refund Policy",
    title: "Order Cancellation and Changes",
    notice: "Dishes and pide are prepared fresh after an order is confirmed. The process below applies to dine-in and pickup orders.",
    sections: [
      { title: "1. Cancelling Before Preparation", body: "You may change or cancel your order by calling the restaurant directly before preparation or packing begins. An order that has been fully prepared or handed to you cannot be cancelled." },
      { title: "2. Wrong or Missing Item", body: "If you notice a mistake or a missing item when you receive your order, please call the restaurant right away. The team will discuss preparing the correct item or putting the matter right." },
      { title: "3. Contact", body: "For cancellations, changes or questions about your order, call the restaurant directly: {phone}. There is no courier delivery to an address; orders are served in the dining room or collected from the restaurant." },
    ],
  },
  ar: {
    badge: "سياسة الإلغاء والاسترداد",
    title: "إلغاء الطلبات وتعديلها",
    notice: "تُحضَّر الأطباق والبيدة طازجة بعد تأكيد الطلب. تنطبق الضوابط التالية على تناول الطعام في المطعم والاستلام منه.",
    sections: [
      { title: "1. الإلغاء قبل بدء التحضير", body: "يمكنك تعديل الطلب أو إلغاؤه بالاتصال المباشر بالمطعم قبل بدء التحضير أو التعبئة. لا يمكن إلغاء طلب اكتمل تحضيره أو تم تسليمه إليك." },
      { title: "2. صنف خاطئ أو ناقص", body: "إذا لاحظت خطأ أو نقصًا عند استلام الطلب، اتصل بالمطعم فورًا. سيتواصل الفريق معك لتحضير الصنف الصحيح أو تصحيح الأمر." },
      { title: "3. التواصل", body: "للإلغاء أو التعديل أو الاستفسار عن الطلب، اتصل بالمطعم مباشرة: {phone}. لا توجد خدمة توصيل إلى العنوان؛ يُقدَّم الطعام في الصالة أو يُستلم من المطعم." },
    ],
  },
  ru: {
    badge: "Политика отмены и возврата",
    title: "Отмена и изменение заказа",
    notice: "Блюда и пиде готовят свежими после подтверждения заказа. Порядок ниже действует для еды в ресторане и самовывоза.",
    sections: [
      { title: "1. Отмена до начала приготовления", body: "Вы можете изменить или отменить заказ, позвонив напрямую в ресторан до начала приготовления или упаковки. Полностью приготовленный или уже выданный заказ отменить нельзя." },
      { title: "2. Неверная или отсутствующая позиция", body: "Если при получении вы заметили ошибку или недостающую позицию, сразу позвоните в ресторан. Команда обсудит приготовление правильного блюда или иное исправление ситуации." },
      { title: "3. Контакт", body: "По вопросам отмены, изменения или вашего заказа звоните напрямую в ресторан: {phone}. Доставки курьером по адресу нет; заказ подают в зале или выдают для самовывоза." },
    ],
  },
  fa: {
    badge: "سیاست لغو و بازپرداخت",
    title: "لغو و تغییر سفارش",
    notice: "خوراک‌ها و پیده پس از تأیید سفارش تازه آماده می‌شوند. روند زیر برای صرف غذا در رستوران و تحویل حضوری است.",
    sections: [
      { title: "۱. لغو پیش از آغاز آماده‌سازی", body: "می‌توانید پیش از آغاز آماده‌سازی یا بسته‌بندی، با تماس مستقیم با رستوران سفارش را تغییر دهید یا لغو کنید. سفارشی که آماده‌سازی آن کامل شده یا به شما تحویل داده شده است قابل لغو نیست." },
      { title: "۲. غذای اشتباه یا کسری سفارش", body: "اگر هنگام تحویل متوجه اشتباه یا کسری شدید، فوراً با رستوران تماس بگیرید. تیم رستوران برای آماده‌کردن غذای درست یا اصلاح موضوع با شما هماهنگ می‌کند." },
      { title: "۳. تماس", body: "برای لغو، تغییر یا پرسش درباره سفارش مستقیماً با رستوران تماس بگیرید: {phone}. ارسال با پیک به نشانی انجام نمی‌شود؛ غذا در سالن سرو یا از رستوران تحویل گرفته می‌شود." },
    ],
  },
  fr: {
    badge: "Politique d’annulation et de remboursement",
    title: "Annulation et modification des commandes",
    notice: "Les plats et les pide sont préparés frais après confirmation de la commande. La procédure ci-dessous concerne les repas sur place et les commandes à emporter.",
    sections: [
      { title: "1. Annuler avant la préparation", body: "Vous pouvez modifier ou annuler votre commande en appelant directement le restaurant avant le début de la préparation ou de l’emballage. Une commande entièrement préparée ou déjà remise ne peut plus être annulée." },
      { title: "2. Article incorrect ou manquant", body: "Si vous remarquez une erreur ou un article manquant à la réception, appelez immédiatement le restaurant. L’équipe verra avec vous comment préparer le bon article ou corriger la situation." },
      { title: "3. Contact", body: "Pour annuler, modifier ou poser une question sur votre commande, appelez directement le restaurant : {phone}. Il n’y a pas de livraison par coursier à une adresse ; les plats sont servis en salle ou retirés au restaurant." },
    ],
  },
  de: {
    badge: "Storno- und Rückerstattungsbedingungen",
    title: "Bestellung stornieren oder ändern",
    notice: "Gerichte und Pide werden nach der Bestellbestätigung frisch zubereitet. Der folgende Ablauf gilt für Essen im Restaurant und Abholbestellungen.",
    sections: [
      { title: "1. Stornierung vor der Zubereitung", body: "Sie können Ihre Bestellung ändern oder stornieren, indem Sie das Restaurant direkt anrufen, bevor Zubereitung oder Verpackung beginnen. Eine fertig zubereitete oder bereits ausgehändigte Bestellung kann nicht mehr storniert werden." },
      { title: "2. Falscher oder fehlender Artikel", body: "Wenn Sie bei der Übergabe einen Fehler oder einen fehlenden Artikel bemerken, rufen Sie bitte sofort im Restaurant an. Das Team bespricht mit Ihnen die Zubereitung des richtigen Artikels oder eine andere Korrektur." },
      { title: "3. Kontakt", body: "Für Stornierungen, Änderungen oder Fragen zu Ihrer Bestellung rufen Sie das Restaurant direkt an: {phone}. Eine Kurierlieferung an eine Adresse gibt es nicht; serviert wird im Gastraum oder die Bestellung wird im Restaurant abgeholt." },
    ],
  },
  it: {
    badge: "Politica di annullamento e rimborso",
    title: "Annullamento e modifica degli ordini",
    notice: "Piatti e pide vengono preparati freschi dopo la conferma dell’ordine. La procedura seguente riguarda il servizio in sala e il ritiro al ristorante.",
    sections: [
      { title: "1. Annullamento prima della preparazione", body: "Puoi modificare o annullare l’ordine chiamando direttamente il ristorante prima che inizino preparazione o confezionamento. Un ordine già preparato per intero o consegnato non può essere annullato." },
      { title: "2. Articolo errato o mancante", body: "Se al ritiro noti un errore o un articolo mancante, chiama subito il ristorante. Il personale concorderà con te la preparazione dell’articolo corretto o un’altra soluzione." },
      { title: "3. Contatti", body: "Per annullamenti, modifiche o domande sul tuo ordine, chiama direttamente il ristorante: {phone}. Non è prevista consegna tramite corriere a un indirizzo; i piatti vengono serviti in sala o ritirati al ristorante." },
    ],
  },
  es: {
    badge: "Política de cancelación y reembolso",
    title: "Cancelación y cambios de pedidos",
    notice: "Los platos y la pide se preparan frescos después de confirmar el pedido. El proceso siguiente se aplica a comer en el restaurante y a recoger el pedido allí.",
    sections: [
      { title: "1. Cancelar antes de la preparación", body: "Puedes cambiar o cancelar tu pedido llamando directamente al restaurante antes de que empiece la preparación o el empaquetado. Un pedido ya preparado por completo o entregado no puede cancelarse." },
      { title: "2. Artículo incorrecto o faltante", body: "Si al recibir el pedido notas un error o falta un artículo, llama enseguida al restaurante. El equipo hablará contigo para preparar el artículo correcto o corregir la situación." },
      { title: "3. Contacto", body: "Para cancelaciones, cambios o preguntas sobre tu pedido, llama directamente al restaurante: {phone}. No hay entrega con mensajero a una dirección; la comida se sirve en el comedor o se recoge en el restaurante." },
    ],
  },
  zh: {
    badge: "取消与退款政策",
    title: "订单取消与更改",
    notice: "菜品和皮得在订单确认后新鲜制作。以下流程适用于堂食和到店自提订单。",
    sections: [
      { title: "1. 制作前取消", body: "在开始制作或打包前，您可以直接致电餐厅更改或取消订单。已经制作完成或交付给您的订单无法取消。" },
      { title: "2. 菜品错误或缺少", body: "如果取餐时发现菜品错误或缺少，请立即致电餐厅。餐厅团队会与您沟通，重新制作正确菜品或妥善处理。" },
      { title: "3. 联系方式", body: "如需取消、更改订单或咨询订单问题，请直接致电餐厅：{phone}。本餐厅不提供快递送餐到地址服务；餐品在餐厅内享用或到店自提。" },
    ],
  },
};
