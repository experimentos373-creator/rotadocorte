import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { servicesData } from "../data/services";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

function ActiveServiceMedia({ service }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.0;
      videoRef.current.play().catch(() => {});
    }
  }, [service?.video]);

  if (service?.video) {
    return (
      <video
        ref={videoRef}
        key={service.video}
        src={service.video}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="w-full h-full object-cover object-center"
      />
    );
  }

  return (
    <img
      src={service?.image}
      alt={service?.name}
      width="800"
      height="600"
      loading="lazy"
      className="w-full h-full object-cover object-center"
    />
  );
}

export default function ServicesPricing({ onSelectService }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeId, setActiveId] = useState(servicesData[0]?.id);

  const activeService = servicesData.find((s) => s.id === activeId) || servicesData[0];

  const border = isDark ? "border-[#F5F1EA]/12" : "border-[#171512]/14";
  const ink = isDark ? "text-[#F5F1EA]" : "text-[#171512]";
  const muted = isDark ? "text-[#B3ABA0]" : "text-[#575047]";
  const accent = isDark ? "text-[#C89B58]" : "text-[#8F6830]";
  const rowActiveBg = isDark ? "bg-[#191714]" : "bg-[#EDE8DE]";
  const panelBg = isDark ? "bg-[#191714]" : "bg-[#EDE8DE]";

  return (
    <section
      id="servicos"
      className={`py-20 sm:py-28 lg:py-36 border-b transition-colors duration-200 ${
        isDark ? "bg-[#11100E]" : "bg-[#F6F3EC]"
      } ${border}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14 space-y-4">
          <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${accent}`}>
            Preçário
          </p>
          <h2 className={`font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.06] ${ink}`}>
            {t.services.title}
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed max-w-[60ch] ${muted}`}>
            {t.services.subtitle}
          </p>
        </div>

        {/* Asymmetric Editorial Price List + Single Sticky Media Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Typographic Price Table */}
          <div className={`lg:col-span-7 border-y divide-y ${border}`}>
            {servicesData.map((service, index) => {
              const isSelected = service.id === activeService.id;
              const num = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  className={`py-6 px-3 sm:px-4 transition-colors duration-150 ${
                    isSelected ? rowActiveBg : "bg-transparent"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveId(service.id)}
                      className="text-left flex-1 min-w-0 cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className={`text-xs font-semibold tabular-nums shrink-0 ${accent}`}>
                          {num}
                        </span>
                        <h3 className={`font-serif text-xl sm:text-2xl font-normal leading-snug transition-colors ${ink} ${
                          isDark ? "group-hover:text-[#C89B58]" : "group-hover:text-[#8F6830]"
                        }`}>
                          {service.name}
                        </h3>
                      </div>

                      <p className={`mt-2 pl-7 text-sm leading-relaxed max-w-[54ch] ${muted}`}>
                        {service.shortDesc}
                      </p>

                      <div className={`mt-2.5 pl-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tabular-nums ${muted}`}>
                        <span>{service.duration}</span>
                        {service.badge && (
                          <span className={`uppercase tracking-[0.08em] font-semibold ${accent}`}>
                            {service.badge}
                          </span>
                        )}
                      </div>
                    </button>

                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <span className={`font-serif text-xl sm:text-2xl tabular-nums whitespace-nowrap ${ink}`}>
                        {service.priceFormatted}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className={`min-h-[40px] px-4 rounded-[4px] border text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap ${
                          isDark
                            ? "border-[#F5F1EA]/25 text-[#F5F1EA] hover:bg-[#C89B58] hover:border-[#C89B58] hover:text-[#11100E]"
                            : "border-[#171512]/25 text-[#171512] hover:bg-[#8F6830] hover:border-[#8F6830] hover:text-[#F6F3EC]"
                        }`}
                      >
                        Agendar
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Single Active Service Preview (Sticky on Desktop) */}
          <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className={`rounded-[4px] border overflow-hidden ${border} ${panelBg}`}>
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#11100E]">
                <ActiveServiceMedia service={activeService} />
              </div>

              <div className="p-6 space-y-5">
                <div className={`flex items-baseline justify-between gap-4 pb-4 border-b ${border}`}>
                  <div>
                    <p className={`text-xs uppercase tracking-[0.1em] ${muted} tabular-nums`}>
                      {activeService.duration}
                    </p>
                    <h3 className={`font-serif text-2xl font-normal mt-1 ${ink}`}>
                      {activeService.name}
                    </h3>
                  </div>
                  <span className={`font-serif text-2xl tabular-nums shrink-0 ${accent}`}>
                    {activeService.priceFormatted}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {activeService.details.map((detail, idx) => (
                    <li key={idx} className={`flex items-start gap-2.5 text-sm leading-snug ${muted}`}>
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${accent}`} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectService(activeService)}
                  className={`w-full ${isDark ? "btn-primary" : "btn-primary-light"}`}
                >
                  <span>Agendar {activeService.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
