import React, { useState } from "react";
import { MessageSquare, Mail, Send, CheckCircle2 } from "lucide-react";

interface Props {
  translations: {
    badge: string;
    title: string;
    subtitle: string;
    whatsapp_btn: string;
    whatsapp_msg: string;
    email_btn: string;
    direct_email: string;
    form_name: string;
    form_email: string;
    form_type: string;
    form_types: string[];
    form_message: string;
    form_send: string;
  };
  lang?: "es" | "en";
}

export function ClientContact({ translations, lang = "es" }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: translations.form_types[0] || "",
    message: "",
  });

  const whatsappUrl = `https://wa.me/524434387892?text=${encodeURIComponent(translations.whatsapp_msg)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(`Solicitud Web: ${formData.type} - ${formData.name}`);
    const mailtoBody = encodeURIComponent(
      `Nombre: ${formData.name}\nCorreo: ${formData.email}\nTipo de Proyecto: ${formData.type}\n\nDetalles:\n${formData.message}`
    );
    window.location.href = `mailto:${translations.direct_email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
  };

  return (
    <section id="contacto" aria-labelledby="contact-heading" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-medium uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" aria-hidden="true"></span>
          <span>{translations.badge}</span>
        </div>
        <h2 id="contact-heading" className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
          {translations.title}
        </h2>
        <p className="text-zinc-400 text-base sm:text-lg">
          {translations.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Canales Directos */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Tarjeta WhatsApp */}
          <div className="p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-4 text-zinc-300" aria-hidden="true">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1.5">WhatsApp Directo</h3>
              <p className="text-zinc-400 text-xs leading-relaxed mb-6">
                {lang === "es"
                  ? "Atención inmediata para consultas técnicas y cotizaciones de proyectos."
                  : "Direct line for project estimates and technical inquiries."}
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs text-center flex items-center justify-center gap-2 transition-colors active:scale-95 shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-zinc-950" />
              <span>{translations.whatsapp_btn}</span>
            </a>
          </div>

          {/* Tarjeta Correo */}
          <div className="p-7 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-4 text-zinc-300" aria-hidden="true">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1.5">Correo Electrónico</h3>
              <p className="text-zinc-300 text-xs font-mono mb-4">
                {translations.direct_email}
              </p>
            </div>

            <a
              href={`mailto:${translations.direct_email}`}
              className="w-full py-2.5 px-5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-medium text-xs text-center flex items-center justify-center gap-2 border border-zinc-700 transition-colors"
            >
              <Mail className="w-4 h-4 text-zinc-400" />
              <span>{translations.email_btn}</span>
            </a>
          </div>
        </div>

        {/* Columna Derecha: Formulario Formal */}
        <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-7 sm:p-8">
          <h3 className="text-lg font-bold text-white mb-5">
            {lang === "es" ? "Formulario de contacto" : "Contact Form"}
          </h3>

          {submitted ? (
            <div className="p-6 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center gap-3 text-zinc-200 text-sm">
              <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
              <span>
                {lang === "es"
                  ? "Gracias por tu mensaje. Se ha abierto tu cliente de correo para enviar la solicitud."
                  : "Thank you for your message. Your email client has been launched with your request."}
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate={false}>
              <div>
                <label htmlFor="contact-name" className="block text-[11px] font-semibold text-zinc-400 mb-1 uppercase tracking-wider">
                  {translations.form_name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={lang === "es" ? "Ingresa tu nombre" : "Enter your full name"}
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-white text-xs transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[11px] font-semibold text-zinc-400 mb-1 uppercase tracking-wider">
                  {translations.form_email}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="nombre@empresa.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-white text-xs transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-type" className="block text-[11px] font-semibold text-zinc-400 mb-1 uppercase tracking-wider">
                  {translations.form_type}
                </label>
                <select
                  id="contact-type"
                  name="projectType"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-white text-xs transition-colors"
                >
                  {translations.form_types.map((type, i) => (
                    <option key={i} value={type} className="bg-zinc-900 text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[11px] font-semibold text-zinc-400 mb-1 uppercase tracking-wider">
                  {lang === "es" ? "Detalles del proyecto" : "Project details"}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={translations.form_message}
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-white text-xs resize-none transition-colors"
                ></textarea>
              </div>

              <button
                type="submit"
                className="mt-1 w-full py-3 px-6 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer shadow-sm"
              >
                <Send className="w-3.5 h-3.5 text-zinc-950" />
                <span>{translations.form_send}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
