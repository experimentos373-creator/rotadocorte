import React from "react";
import { Calendar, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { shopInfo } from "../data/services";

export default function FloatingCTA({ onOpenBooking }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <aside
      aria-label="Ações rápidas"
      className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t px-4 py-2.5 transition-colors duration-150 ${
        isDark
          ? "bg-[#11100E] border-[#F5F1EA]/14"
          : "bg-[#F6F3EC] border-[#171512]/14"
      }`}
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
        <a
          href={`tel:${shopInfo.phoneClean}`}
          className={isDark ? "btn-secondary-dark w-full" : "btn-secondary-light w-full"}
          aria-label="Ligar para a barbearia Rota Do Corte"
        >
          <Phone className="w-4 h-4" />
          <span>Ligar</span>
        </a>

        <button
          type="button"
          onClick={() => onOpenBooking()}
          className={`${isDark ? "btn-primary" : "btn-primary-light"} w-full whitespace-nowrap`}
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span>Agendar</span>
        </button>
      </div>
    </aside>
  );
}
