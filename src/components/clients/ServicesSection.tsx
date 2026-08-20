"use client";
import React from "react";
import { Smartphone, Zap, MessageSquare, Search, CreditCard, ShieldCheck } from "lucide-react";

interface Props {
  translations: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      icon: string;
      title: string;
      description: string;
    }>;
  };
}

export function ServicesSection({ translations }: Props) {
  const getIcon = (iconName: string) => {
    const props = { className: "w-5 h-5 text-zinc-300" };
    switch (iconName) {
      case "smartphone":
        return <Smartphone {...props} />;
      case "zap":
        return <Zap {...props} />;
      case "message-circle":
        return <MessageSquare {...props} />;
      case "search":
        return <Search {...props} />;
      case "credit-card":
        return <CreditCard {...props} />;
      case "shield-check":
        return <ShieldCheck {...props} />;
      default:
        return <Zap {...props} />;
    }
  };

  return (
    <section id="servicios" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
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

      {/* Grid de Servicios */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {translations.items.map((item, index) => (
          <div
            key={index}
            className="p-8 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-zinc-800/80 border border-zinc-700/80 flex items-center justify-center mb-6">
                {getIcon(item.icon)}
              </div>
              <h3 className="text-lg font-bold text-white mb-2.5">
                {item.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
