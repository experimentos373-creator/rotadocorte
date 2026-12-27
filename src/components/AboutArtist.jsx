import React from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { shopInfo } from "../data/services";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

export default function AboutArtist({ onOpenBooking }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const border = isDark ? "border-[#F5F1EA]/12" : "border-[#171512]/14";
  const ink = isDark ? "text-[#F5F1EA]" : "text-[#171512]";
  const muted = isDark ? "text-[#B3ABA0]" : "text-[#575047]";
  const accent = isDark ? "text-[#C89B58]" : "text-[#8F6830]";

  return (
    <section
      id="sobre"
      className={`py-20 sm:py-28 lg:py-36 border-b transition-colors duration-200 ${
        isDark ? "bg-[#11100E]" : "bg-[#F6F3EC]"
      } ${border}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Real portrait with clean caption below (no overlay clutter) */}
          <figure className="lg:col-span-5">
            <div className={`w-full aspect-[4/5] overflow-hidden rounded-[4px] border ${border} ${
              isDark ? "bg-[#191714]" : "bg-[#EDE8DE]"
            }`}>
              <img
                src="/images/gabriel_portrait.jpg"
                alt="Gabriel, barbeiro e fundador da Rota Do Corte no Paião"
                width="800"
                height="1000"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className={`mt-3 pt-3 border-t flex items-baseline justify-between gap-4 ${border}`}>
              <span className={`font-serif text-lg ${ink}`}>Gabriel</span>
              <span className={`text-xs uppercase tracking-[0.1em] ${accent}`}>
                {t.about?.tag || "Barbeiro · Paião"}
              </span>
            </figcaption>
          </figure>

          {/* Editorial narrative + numbered items */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${accent}`}>
                O Ofício
              </p>
              <h2 className={`font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.06] ${ink}`}>
                {t.about?.title || "Gabriel & a Rota Do Corte"}
              </h2>
              <p className={`text-base sm:text-lg leading-relaxed max-w-[62ch] ${muted}`}>
                {t.about?.description}
              </p>
            </div>

            <ol className={`divide-y border-y ${border}`}>
              <li className="py-6 grid grid-cols-12 gap-4 items-baseline">
                <span className={`col-span-2 sm:col-span-1 font-serif text-lg tabular-nums ${accent}`}>
                  01
                </span>
                <div className="col-span-10 sm:col-span-11 space-y-1">
                  <h3 className={`font-serif text-xl sm:text-2xl font-normal ${ink}`}>
                    {t.about?.feature1Title || "Degradês & Razor Art"}
                  </h3>
                  <p className={`text-sm sm:text-base leading-relaxed max-w-[58ch] ${muted}`}>
                    {t.about?.feature1Desc}
                  </p>
                </div>
              </li>

              <li className="py-6 grid grid-cols-12 gap-4 items-baseline">
                <span className={`col-span-2 sm:col-span-1 font-serif text-lg tabular-nums ${accent}`}>
                  02
                </span>
                <div className="col-span-10 sm:col-span-11 space-y-1">
                  <h3 className={`font-serif text-xl sm:text-2xl font-normal ${ink}`}>
                    {t.about?.feature2Title || "Barbaterapia com Ozónio"}
                  </h3>
                  <p className={`text-sm sm:text-base leading-relaxed max-w-[58ch] ${muted}`}>
                    {t.about?.feature2Desc}
                  </p>
                </div>
              </li>
            </ol>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 pt-2">
              <a
                href={shopInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={isDark ? "btn-secondary-dark w-full sm:w-auto" : "btn-secondary-light w-full sm:w-auto"}
              >
                <Instagram className="w-4 h-4" />
                <span>{shopInfo.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <p className={`text-xs sm:text-sm tabular-nums ${muted}`}>
                {t.about?.scheduleNote || "Seg.: 13:00 – 22:00 | Ter. a Sex.: 10:00 – 22:00 | Sáb.: 10:00 – 18:00"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
