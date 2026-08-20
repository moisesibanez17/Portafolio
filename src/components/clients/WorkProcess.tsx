"use client";
import React from "react";
import { ArrowRight } from "lucide-react";

interface Props {
  translations: {
    badge: string;
    title: string;
    subtitle: string;
    steps: Array<{
      step: string;
      title: string;
      description: string;
    }>;
  };
}

export function WorkProcess({ translations }: Props) {
  return (
    <section id="proceso" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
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

      {/* Grid de Metodología */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {translations.steps.map((step, idx) => (
          <div
            key={idx}
            className="p-7 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-2xl font-bold text-zinc-600 font-mono">
                  {step.step}
                </span>
                {idx < translations.steps.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-zinc-700" />
                )}
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
