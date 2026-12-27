import React from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Hero({ onOpenBooking }) {
  const { t } = useLanguage();

  const scrollTo = (e, id) => {
    if (e) e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[82vh] sm:min-h-[88vh] flex flex-col justify-between bg-[#11100E] text-[#F5F1EA] overflow-hidden border-b border-[#F5F1EA]/12"
    >
      <img
        src="/images/hero_gabriel_beauty.png"
        alt="Gabriel a cortar cabelo na barbearia Rota Do Corte no Paião"
        width="1920"
        height="1080"
        className="absolute inset-0 w-full h-full object-cover object-[78%_top] sm:object-[right_center]"
      />

      {/* Clean directional scrim for reliable AA text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/82 to-[#11100E]/45 sm:hidden pointer-events-none" />
      <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#11100E] via-[#11100E]/88 via-48% to-[#11100E]/20 pointer-events-none" />

      {/* Main editorial content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full pt-20 pb-12 sm:pt-28 sm:pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C89B58]">
            Paião · Figueira da Foz
          </p>

          <h1 className="font-serif text-[clamp(2.75rem,8vw,6rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#F5F1EA]">
            {t.hero.titleMain || "Rota Do Corte"}
          </h1>

          <div className="space-y-1.5 max-w-lg">
            <p className="text-lg sm:text-xl font-medium text-[#F5F1EA] leading-snug">
              {t.hero.subtitle1}
            </p>
            <p className="text-sm sm:text-base text-[#D3CCC2] leading-relaxed">
              {t.hero.subtitle2}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-primary w-full sm:w-auto px-7"
            >
              <span>{t.hero.ctaBook}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="#servicos"
              onClick={(e) => scrollTo(e, "servicos")}
              className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[48px] text-xs font-semibold uppercase tracking-[0.1em] text-[#F5F1EA] border-b border-[#F5F1EA]/35 hover:border-[#C89B58] hover:text-[#C89B58] transition-colors w-full sm:w-auto px-1"
            >
              <span>{t.hero.ctaServices}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Flat typographic facts strip separated by 1px hairlines (no cards, no blur) */}
      <div className="relative z-10 border-t border-[#F5F1EA]/14 bg-[#11100E]/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#F5F1EA]/14">
            <div className="py-4 sm:py-5 sm:pr-8 flex sm:flex-col justify-between items-baseline gap-2">
              <dt className="text-xs uppercase tracking-[0.1em] text-[#B3ABA0]">
                {t.hero.cardDays || "Seg. a Sáb."}
              </dt>
              <dd className="font-serif text-lg sm:text-xl text-[#F5F1EA] tabular-nums">
                {t.hero.cardHours || "10:00 – 22:00"}
              </dd>
            </div>

            <div className="py-4 sm:py-5 sm:px-8 flex sm:flex-col justify-between items-baseline gap-2">
              <dt className="text-xs uppercase tracking-[0.1em] text-[#B3ABA0]">
                {t.hero.cardLunchLabel || "Pausa Almoço"}
              </dt>
              <dd className="font-serif text-lg sm:text-xl text-[#F5F1EA] tabular-nums">
                {t.hero.cardLunch || "13:00 – 14:00"}
              </dd>
            </div>

            <div className="py-4 sm:py-5 sm:pl-8 flex sm:flex-col justify-between items-baseline gap-2">
              <dt className="text-xs uppercase tracking-[0.1em] text-[#B3ABA0]">
                {t.hero.cardOzoneLabel || "Barbaterapia"}
              </dt>
              <dd className="font-serif text-lg sm:text-xl text-[#C89B58]">
                {t.hero.cardOzone || "Vapor de Ozónio"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
