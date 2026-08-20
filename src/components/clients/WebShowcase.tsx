"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, MessageSquare, ArrowUpRight } from "lucide-react";
import clientProjects from "../../data/clientProjects.json";

interface Props {
  translations: {
    badge: string;
    title: string;
    subtitle: string;
    filter_all: string;
    filter_ecommerce: string;
    filter_landing: string;
    filter_corporate: string;
    filter_platform: string;
    btn_live_demo: string;
    btn_request_similar: string;
    features_label: string;
  };
  lang?: "es" | "en";
}

export function WebShowcase({ translations, lang = "es" }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: translations.filter_all },
    { id: "ecommerce", label: translations.filter_ecommerce },
    { id: "landing", label: translations.filter_landing },
    { id: "corporate", label: translations.filter_corporate },
    { id: "platform", label: translations.filter_platform },
  ];

  const filteredProjects = selectedCategory === "all"
    ? clientProjects
    : clientProjects.filter((p) => p.category === selectedCategory);

  const getWhatsAppLink = (projectTitle: string) => {
    const text = lang === "es"
      ? `Hola Moisés, me interesa el diseño y estructura de "${projectTitle}" y deseo cotizar una propuesta similar para mi proyecto.`
      : `Hi Moisés, I am interested in the layout of "${projectTitle}" and would like to request a proposal for my project.`;
    return `https://wa.me/524434387892?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="disenos" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Header de Sección */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-medium uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
          <span>{translations.badge}</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
          {translations.title}
        </h2>
        <p className="text-zinc-400 text-base sm:text-lg">
          {translations.subtitle}
        </p>
      </div>

      {/* Filtros de Categoría */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-14">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs transition-colors duration-150 cursor-pointer ${
                isActive
                  ? "bg-white text-zinc-950 font-semibold shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 border border-zinc-800"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Grid de Proyectos */}
      <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project) => {
            const title = lang === "es" ? project.title_es : project.title_en;
            const desc = lang === "es" ? project.desc_es : project.desc_en;
            const badge = lang === "es" ? project.badge_es : project.badge_en;
            const features = lang === "es" ? project.features_es : project.features_en;

            return (
              <motion.article
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                key={project.id}
                className="group flex flex-col bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 rounded-2xl overflow-hidden transition-all duration-300"
              >
                {/* Mockup de Navegador Minimalista */}
                <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800/80 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-800 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-800 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-800 inline-block"></span>
                  </div>
                  
                  <div className="flex-1 max-w-xs mx-auto bg-zinc-900/60 px-3 py-1 rounded text-[11px] text-zinc-500 text-center truncate border border-zinc-800/80 font-mono">
                    <span className="text-zinc-600">https://</span>
                    <span>{project.id}.demo</span>
                  </div>

                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700/80">
                    {badge}
                  </span>
                </div>

                {/* Vista previa de imagen */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={project.image}
                    alt={title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent opacity-30 group-hover:opacity-10 transition-opacity" />
                </div>

                {/* Contenido de la tarjeta */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-zinc-200 transition-colors">
                      {title}
                    </h3>
                    <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                      {desc}
                    </p>

                    {/* Lista de características */}
                    <div className="mb-6 bg-zinc-950/50 rounded-xl p-4 border border-zinc-800/80">
                      <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block mb-2.5">
                        {translations.features_label}
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {features.map((feat, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                            <Check className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-colors border border-zinc-700"
                      >
                        <span>{translations.btn_live_demo}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                      </a>
                    ) : (
                      <div className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl bg-zinc-900 text-zinc-500 text-xs font-medium text-center border border-zinc-800">
                        {lang === "es" ? "Diseño a medida" : "Custom layout"}
                      </div>
                    )}

                    <a
                      href={getWhatsAppLink(title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-colors border border-zinc-800 hover:border-zinc-600 active:scale-95"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-zinc-400" />
                      <span>{translations.btn_request_similar}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
