import React from "react";
import { clientReviews } from "../data/gallery";
import { useTheme } from "../context/ThemeContext";

export default function Testimonials() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const border = isDark ? "border-[#F5F1EA]/12" : "border-[#171512]/14";
  const ink = isDark ? "text-[#F5F1EA]" : "text-[#171512]";
  const muted = isDark ? "text-[#B3ABA0]" : "text-[#575047]";
  const accent = isDark ? "text-[#C89B58]" : "text-[#8F6830]";

  return (
    <section
      id="avaliacoes"
      className={`py-20 sm:py-28 lg:py-32 border-b transition-colors duration-200 ${
        isDark ? "bg-[#151310]" : "bg-[#EDE8DE]"
      } ${border}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14 space-y-4">
          <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${accent}`}>
            Avaliações no Google
          </p>
          <h2 className={`font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.06] ${ink}`}>
            O que dizem os clientes
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${muted}`}>
            Críticas públicas de quem frequenta a Rota Do Corte no Paião.
          </p>
        </div>

        {/* Clean 2x2 editorial grid separated by 1px hairlines (no cards, no green check badges) */}
        <div className={`grid grid-cols-1 md:grid-cols-2 border-t ${border}`}>
          {clientReviews.map((review, idx) => (
            <figure
              key={review.id}
              className={`py-8 sm:py-10 flex flex-col justify-between gap-6 border-b ${border} ${
                idx % 2 === 0 ? `md:pr-10 md:border-r ${border}` : "md:pl-10"
              }`}
            >
              <blockquote className={`font-serif text-xl sm:text-2xl font-normal leading-snug ${ink}`}>
                “{review.comment}”
              </blockquote>

              <figcaption className="flex items-baseline justify-between gap-4 text-xs">
                <div>
                  <span className={`font-semibold text-sm block ${ink}`}>
                    {review.author}
                  </span>
                  <span className={`${muted}`}>
                    {review.role} · {review.date}
                  </span>
                </div>
                <span className={`font-semibold tabular-nums uppercase tracking-[0.08em] shrink-0 ${accent}`}>
                  {review.rating}/5
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
