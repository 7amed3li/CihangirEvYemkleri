"use client";

import React, { useState } from "react";
import { RESTAURANT_CONFIG } from "@/data/restaurantConfig";
import { Phone, MapPin, Clock, PaperPlaneTilt, CheckCircle, WarningCircle } from "@phosphor-icons/react";

import { CONTACT_PAGE_CONTENT } from "@/data/subpagesContent";
import { FOOTER_TRANSLATIONS } from "@/data/footerTranslations";
import { Locale } from "@/i18n/translations";

interface ContactClientProps {
  locale: string;
}

export default function ContactClient({ locale }: ContactClientProps) {
  const isRtl = locale === "ar" || locale === "fa";
  const [formData, setFormData] = useState({ name: "", contact: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const t = CONTACT_PAGE_CONTENT[locale as Locale] || CONTACT_PAGE_CONTENT.tr;
  const phoneCopy = {
    tr: { formTitle: "Telefon Görüşmesi İçin Mesaj Hazırlayın", formNotice: "Bu form mesaj göndermez. Notunuzu hazırlayın, sonra restoranı arayıp telefonda iletin.", ready: "Mesajınız hazır. Restoranı arayıp mesajınızı telefonda iletebilirsiniz; bu form mesaj göndermez.", call: "Restoranı Ara", again: "Yeni mesaj yaz" },
    en: { formTitle: "Prepare a Message for Your Call", formNotice: "This form does not send messages. Prepare your note, then call the restaurant and read it to the team.", ready: "Your message is ready. Call the restaurant and read it to the team; this form does not send messages.", call: "Call the Restaurant", again: "Write another message" },
    ar: { formTitle: "جهّز رسالة لمكالمتك", formNotice: "هذا النموذج لا يرسل الرسائل. جهّز ملاحظتك ثم اتصل بالمطعم واقرأها للفريق.", ready: "رسالتك جاهزة. اتصل بالمطعم واقرأها للفريق؛ هذا النموذج لا يرسل الرسائل.", call: "اتصل بالمطعم", again: "كتابة رسالة أخرى" },
    ru: { formTitle: "Подготовьте сообщение для звонка", formNotice: "Эта форма сообщения не отправляет. Подготовьте текст, затем позвоните в ресторан и продиктуйте его команде.", ready: "Сообщение готово. Позвоните в ресторан и продиктуйте его команде; эта форма сообщения не отправляет.", call: "Позвонить в ресторан", again: "Написать другое сообщение" },
    fa: { formTitle: "پیام خود را برای تماس آماده کنید", formNotice: "این فرم پیام ارسال نمی‌کند. متن را آماده کنید، سپس با رستوران تماس بگیرید و آن را برای تیم بخوانید.", ready: "پیام شما آماده است. با رستوران تماس بگیرید و آن را برای تیم بخوانید؛ این فرم پیام ارسال نمی‌کند.", call: "تماس با رستوران", again: "نوشتن پیام دیگر" },
    fr: { formTitle: "Préparez un message pour votre appel", formNotice: "Ce formulaire n’envoie aucun message. Préparez votre note, puis appelez le restaurant et lisez-la à l’équipe.", ready: "Votre message est prêt. Appelez le restaurant et lisez-le à l’équipe ; ce formulaire n’envoie aucun message.", call: "Appeler le restaurant", again: "Écrire un autre message" },
    de: { formTitle: "Nachricht für Ihren Anruf vorbereiten", formNotice: "Dieses Formular sendet keine Nachrichten. Bereiten Sie Ihre Notiz vor und lesen Sie sie dem Team am Telefon vor.", ready: "Ihre Nachricht ist bereit. Rufen Sie das Restaurant an und lesen Sie sie dem Team vor; dieses Formular sendet keine Nachrichten.", call: "Restaurant anrufen", again: "Weitere Nachricht schreiben" },
    it: { formTitle: "Prepara un messaggio per la chiamata", formNotice: "Questo modulo non invia messaggi. Prepara la nota, poi chiama il ristorante e leggila al personale.", ready: "Il messaggio è pronto. Chiama il ristorante e leggilo al personale; questo modulo non invia messaggi.", call: "Chiama il ristorante", again: "Scrivi un altro messaggio" },
    es: { formTitle: "Prepara un mensaje para tu llamada", formNotice: "Este formulario no envía mensajes. Prepara tu nota y luego llama al restaurante para leerla al equipo.", ready: "Tu mensaje está listo. Llama al restaurante y léelo al equipo; este formulario no envía mensajes.", call: "Llamar al restaurante", again: "Escribir otro mensaje" },
    zh: { formTitle: "准备通话留言", formNotice: "此表单不会发送留言。请先写好内容，然后致电餐厅并读给工作人员。", ready: "留言已准备好。请致电餐厅并将留言读给工作人员；此表单不会发送留言。", call: "致电餐厅", again: "再写一条留言" },
  }[locale as Locale] || { formTitle: "Telefon Görüşmesi İçin Mesaj Hazırlayın", formNotice: "Bu form mesaj göndermez. Notunuzu hazırlayın, sonra restoranı arayıp telefonda iletin.", ready: "Mesajınız hazır. Restoranı arayıp mesajınızı telefonda iletebilirsiniz; bu form mesaj göndermez.", call: "Restoranı Ara", again: "Yeni mesaj yaz" };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage(t.errorFillMsg);
      return;
    }

    setStatus("success");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12" dir={isRtl ? "rtl" : "ltr"}>
      {/* Header Banner */}
      <div className="text-center mb-10">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-[#C64C32]/10 text-[#C64C32] border border-[#C64C32]/25 mb-3">
          {t.badge}
        </span>
        <h1
          className="text-2xl sm:text-4xl font-black text-[#253D2C] mb-3"
          style={{ fontFamily: "var(--font-cairo)" }}
        >
          {t.title}
        </h1>
        <p className="text-sm sm:text-base text-[#5F6B55] max-w-2xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      {/* Grid: Details Left, Form Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          {/* Phone Card */}
          <div className="bg-[#FFFFFF] border border-[#C64C32]/20 rounded-2xl p-5 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C64C32] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Phone size={22} weight="bold" />
              </div>
              <div className="flex-1">
                <h2 className="text-sm font-bold text-[#253D2C] uppercase tracking-wider mb-1">
                  {t.callUs}
                </h2>
                <a
                  href={`tel:${RESTAURANT_CONFIG.phone.tel}`}
                  className="text-lg font-black text-[#C64C32] hover:text-[#A83F29] transition-colors block"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {RESTAURANT_CONFIG.phone.display}
                </a>
                <p className="text-xs text-[#5F6B55] mt-1">
                  {t.deliveryNoticeDesc}
                </p>
              </div>
            </div>
            <a
              href={`tel:${RESTAURANT_CONFIG.phone.tel}`}
              className="mt-4 w-full py-2.5 rounded-xl bg-[#C64C32] hover:bg-[#A83F29] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <span>{t.callUs}</span>
            </a>
          </div>

          {/* Address & Maps Card */}
          <div className="bg-[#FFFAF0] border border-[#253D2C]/14 rounded-2xl p-5 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C64C32] text-white flex items-center justify-center shrink-0">
                <MapPin size={22} weight="bold" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#253D2C] uppercase tracking-wider mb-1">
                  {t.addressTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#596752] font-medium leading-relaxed">
                  {RESTAURANT_CONFIG.address.fullText}
                </p>
              </div>
            </div>
            <a
              href={RESTAURANT_CONFIG.address.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 w-full py-2 rounded-xl border border-[#253D2C]/24 bg-[#F6F1E7] hover:bg-[#C64C32] hover:text-white text-[#253D2C] font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-2xs"
            >
              <span>{t.openMap}</span>
            </a>
          </div>

          {/* Hours Card */}
          <div className="bg-[#FFFAF0] border border-[#253D2C]/14 rounded-2xl p-5 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#5F6B55] text-white flex items-center justify-center shrink-0">
                <Clock size={22} weight="bold" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#253D2C] uppercase tracking-wider mb-1">
                  {t.hoursTitle}
                </h3>
                <p className="text-sm font-black text-[#253D2C]">
                  {(FOOTER_TRANSLATIONS[locale as Locale] || FOOTER_TRANSLATIONS.tr).hours}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Map & Message Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Map Embed */}
          <div className="rounded-2xl overflow-hidden border-2 border-[#253D2C]/20 shadow-md bg-[#F6F1E7]">
            <iframe
              title={t.addressTitle}
              src={RESTAURANT_CONFIG.address.googleMapsEmbedUrl}
              width="100%"
              height="240"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-60 filter contrast-105"
            />
          </div>

          {/* Contact Form */}
          <div className="bg-[#FFFAF0] border border-[#253D2C]/14 rounded-2xl p-6 shadow-xs text-start">
            <h3
              className="text-lg font-bold text-[#253D2C] mb-1"
              style={{ fontFamily: "var(--font-cairo)" }}
            >
              {phoneCopy.formTitle}
            </h3>
            <p className="text-xs text-[#5F6B55] mb-5 leading-relaxed">
              {phoneCopy.formNotice}
            </p>

            {status === "success" ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-start gap-3 text-xs leading-relaxed">
                <CheckCircle size={20} weight="fill" className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold mb-1">{phoneCopy.ready}</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="underline text-emerald-800 font-semibold cursor-pointer text-[11px] mt-1"
                  >
                    {phoneCopy.again}
                  </button>
                  <a
                    href={`tel:${RESTAURANT_CONFIG.phone.tel}`}
                    className="mt-3 inline-flex rounded-lg bg-[#C64C32] px-4 py-2 font-bold text-white"
                  >
                    {phoneCopy.call}: {RESTAURANT_CONFIG.phone.display}
                  </a>
                  <p className="mt-3 whitespace-pre-line rounded-lg bg-white/70 p-3 text-[#253D2C]">
                    {formData.name} · {formData.contact}
{formData.message}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status === "error" && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <WarningCircle size={16} weight="bold" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-[#253D2C] mb-1">
                    {t.nameLabel} <span className="text-[#C64C32]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#253D2C]/17 bg-white text-xs text-[#253D2C] focus:outline-hidden focus:border-[#253D2C] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#253D2C] mb-1">
                    {t.contactLabel} <span className="text-[#C64C32]">*</span>
                  </label>
                  <input
                    type="tel"
                    name="contact"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#253D2C]/17 bg-white text-xs text-[#253D2C] focus:outline-hidden focus:border-[#253D2C] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#253D2C] mb-1">
                    {t.messageLabel} <span className="text-[#C64C32]">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#253D2C]/17 bg-white text-xs text-[#253D2C] focus:outline-hidden focus:border-[#253D2C] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-3 rounded-xl bg-[#C64C32] hover:bg-[#856632] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <PaperPlaneTilt size={16} weight="bold" />
                  <span>{phoneCopy.call}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
