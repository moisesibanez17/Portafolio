"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";

interface Props {
  translations: {
    badge: string;
    title_highlight: string;
    title_rest: string;
    subtitle: string;
    btn_showcase: string;
    btn_quote: string;
    stats: Array<{ value: string; label: string }>;
  };
  lang?: string;
}

export function ClientHero({ translations, lang = "es" }: Props) {
  const whatsappMessage = encodeURIComponent(
    lang === "es"
      ? "Hola Moisés, me gustaría solicitar una cotización para un sitio web."
      : "Hi Moisés, I would like to request a quote for a website."
  );

  return (
    <section
      id="inicio"
      className="min-h-[92vh] w-full bg-zinc-950 flex flex-col items-center justify-center relative pt-28 pb-16 px-4 overflow-hidden"
    >
      {/* Fondo con gradiente radial suave y sutil */}
      <div 
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(39,39,42,0.35)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center"
        >
          {/* Badge formal */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-medium tracking-wide uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
            <span>{translations.badge}</span>
          </div>

          {/* Titular Principal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.18] mb-6">
            <span>{translations.title_highlight}</span>{" "}
            <span className="text-zinc-400">{translations.title_rest}</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-zinc-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-normal leading-relaxed mb-10">
            {translations.subtitle}
          </p>

          {/* Acciones principales */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md sm:max-w-none mb-16">
            <a
              href="#disenos"
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-sm transition-colors duration-150 flex items-center justify-center gap-2 shadow-sm active:scale-95"
            >
              <span>{translations.btn_showcase}</span>
              <ArrowRight className="w-4 h-4 text-zinc-950" />
            </a>

            <a
              href={`https://wa.me/524434387892?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-800 font-medium text-sm transition-colors duration-150 flex items-center justify-center gap-2 active:scale-95"
            >
              <MessageSquare className="w-4 h-4 text-zinc-400" />
              <span>{translations.btn_quote}</span>
            </a>
          </div>

          {/* Métricas clave */}
          <div className="grid grid-cols-3 gap-4 sm:gap-10 w-full max-w-2xl pt-8 border-t border-zinc-800/80">
            {translations.stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center"
              >
                <span className="text-xl sm:text-2xl font-bold text-zinc-100 font-mono">
                  {stat.value}
                </span>
                <span className="text-xs text-zinc-400 font-medium text-center mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
