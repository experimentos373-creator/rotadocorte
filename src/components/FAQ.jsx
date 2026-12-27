import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs } from "../data/gallery";
import { useTheme } from "../context/ThemeContext";

export default function FAQ() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  const border = isDark ? "border-[#F5F1EA]/12" : "border-[#171512]/14";
  const ink = isDark ? "text-[#F5F1EA]" : "text-[#171512]";
  const muted = isDark ? "text-[#B3ABA0]" : "text-[#575047]";
  const accent = isDark ? "text-[#C89B58]" : "text-[#8F6830]";

  return (
    <section
      id="faq"
      className={`py-20 sm:py-28 lg:py-32 border-b transition-colors duration-200 ${
        isDark ? "bg-[#11100E]" : "bg-[#F6F3EC]"
      } ${border}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${accent}`}>
              Perguntas Frequentes
            </p>
            <h2 className={`font-serif text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.06] ${ink}`}>
              Antes de marcar
            </h2>
            <p className={`text-base leading-relaxed ${muted}`}>
              Informação direta sobre agendamentos, barbaterapia com ozónio e horários no Paião.
            </p>
          </div>

          <div className={`lg:col-span-8 border-y divide-y ${border}`}>
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className="py-1">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-6 cursor-pointer min-h-[48px] group"
                  >
                    <span className={`font-serif text-lg sm:text-xl font-normal leading-snug transition-colors ${ink} ${
                      isDark ? "group-hover:text-[#C89B58]" : "group-hover:text-[#8F6830]"
                    }`}>
                      {faq.question}
                    </span>
                    <span className={`shrink-0 ${accent}`} aria-hidden="true">
                      {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className={`pb-6 pr-8 text-sm sm:text-base leading-relaxed max-w-[62ch] ${muted}`}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
