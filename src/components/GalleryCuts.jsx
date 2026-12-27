import React from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { galleryItems } from "../data/gallery";
import { shopInfo } from "../data/services";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

export default function GalleryCuts() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const border = isDark ? "border-[#F5F1EA]/12" : "border-[#171512]/14";
  const ink = isDark ? "text-[#F5F1EA]" : "text-[#171512]";
  const muted = isDark ? "text-[#B3ABA0]" : "text-[#575047]";
  const accent = isDark ? "text-[#C89B58]" : "text-[#8F6830]";

  // Asymmetric editorial spans on desktop (avoids 3 identical repeated columns)
  const getSpanClass = (idx) => {
    if (idx === 0) return "md:col-span-7";
    if (idx === 1) return "md:col-span-5";
    if (idx === 2) return "md:col-span-4";
    if (idx === 3) return "md:col-span-4";
    if (idx === 4) return "md:col-span-4";
    return "md:col-span-12 lg:col-span-6";
  };

  return (
    <section
      id="galeria"
      className={`py-20 sm:py-28 lg:py-36 border-b transition-colors duration-200 ${
        isDark ? "bg-[#11100E]" : "bg-[#F6F3EC]"
      } ${border}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-4">
            <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${accent}`}>
              Galeria
            </p>
            <h2 className={`font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.06] ${ink}`}>
              {t.gallery.title}
            </h2>
            <p className={`text-base sm:text-lg leading-relaxed max-w-[58ch] ${muted}`}>
              {t.gallery.subtitle}
            </p>
          </div>

          <a
            href={shopInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${isDark ? "btn-secondary-dark" : "btn-secondary-light"} shrink-0 w-full sm:w-auto`}
          >
            <Instagram className="w-4 h-4" />
            <span>{shopInfo.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Asymmetric editorial grid with crisp photos (no overlays, no floating badges) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10">
          {galleryItems.map((item, idx) => (
            <figure
              key={item.id}
              className={`group flex flex-col ${getSpanClass(idx)}`}
            >
              <div className={`w-full overflow-hidden rounded-[4px] border ${border} ${
                idx === 0 || idx === 1
                  ? "aspect-[4/3]"
                  : idx === 5
                    ? "aspect-[16/9]"
                    : "aspect-[4/5]"
              } ${isDark ? "bg-[#191714]" : "bg-[#EDE8DE]"}`}>
                {item.video ? (
                  <video
                    src={item.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <img
                    src={item.image}
                    alt={item.title}
                    width="800"
                    height="600"
                    loading="lazy"
                    className={`w-full h-full object-cover ${item.objectPosition || "object-center"} transition-transform duration-300 group-hover:scale-[1.02]`}
                  />
                )}
              </div>

              <figcaption className={`mt-3 pt-3 border-t ${border} flex flex-col gap-1`}>
                <span className={`text-xs font-semibold uppercase tracking-[0.1em] ${accent}`}>
                  {item.categoryLabel}
                </span>
                <h3 className={`font-serif text-lg sm:text-xl font-normal leading-snug ${ink}`}>
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed ${muted}`}>
                  {item.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
