import React from "react";
import { Instagram, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { shopInfo } from "../data/services";
import { useTheme } from "../context/ThemeContext";

export default function Footer({ onOpenBooking, onOpenPrivacy, onOpenTerms }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer className={`pt-16 pb-28 lg:pb-12 border-t text-sm ${
      isDark
        ? "bg-[#0C0B09] text-[#F5F1EA] border-[#F5F1EA]/12"
        : "bg-[#171512] text-[#F6F3EC] border-[#171512]"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#F5F1EA]/12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Rota Do Corte"
                width="36"
                height="36"
                className="w-9 h-9 object-contain"
              />
              <div>
                <span className="font-serif text-lg block leading-none">
                  Rota Do Corte
                </span>
                <span className="text-xs uppercase tracking-[0.12em] text-[#C89B58] mt-1 block">
                  Paião · Figueira da Foz
                </span>
              </div>
            </div>

            <p className="text-sm text-[#B3ABA0] max-w-sm leading-relaxed">
              Barbearia e barbaterapia com vaporizador de ozónio no Paião. Atendimento por Gabriel.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={shopInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] min-w-[40px] rounded-[4px] border border-[#F5F1EA]/18 flex items-center justify-center text-[#F5F1EA] hover:border-[#C89B58] hover:text-[#C89B58] transition-colors"
                aria-label="Instagram Rota Do Corte"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={`tel:${shopInfo.phoneClean}`}
                className="min-h-[40px] min-w-[40px] rounded-[4px] border border-[#F5F1EA]/18 flex items-center justify-center text-[#F5F1EA] hover:border-[#C89B58] hover:text-[#C89B58] transition-colors"
                aria-label="Ligar para Rota Do Corte"
              >
                <Phone className="w-4 h-4" />
              </a>

              <a
                href={shopInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] min-w-[40px] rounded-[4px] border border-[#F5F1EA]/18 flex items-center justify-center text-[#F5F1EA] hover:border-[#C89B58] hover:text-[#C89B58] transition-colors"
                aria-label="Google Maps Rota Do Corte"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#C89B58]">
              Navegação
            </p>
            <ul className="space-y-2 text-sm text-[#B3ABA0]">
              <li><a href="#servicos" className="hover:text-[#F5F1EA] transition-colors">Preçário</a></li>
              <li><a href="#sobre" className="hover:text-[#F5F1EA] transition-colors">Gabriel</a></li>
              <li><a href="#ozonio" className="hover:text-[#F5F1EA] transition-colors">Barbaterapia</a></li>
              <li><a href="#galeria" className="hover:text-[#F5F1EA] transition-colors">Galeria</a></li>
              <li><a href="#localizacao" className="hover:text-[#F5F1EA] transition-colors">Localização</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#C89B58]">
              Contacto
            </p>
            <p className="text-sm text-[#B3ABA0]">{shopInfo.address}</p>
            <div>
              <a
                href={`tel:${shopInfo.phoneClean}`}
                className="font-serif text-xl tabular-nums text-[#F5F1EA] hover:text-[#C89B58] transition-colors"
              >
                {shopInfo.phone}
              </a>
              <p className="text-xs text-[#B3ABA0]">Chamada para a rede móvel nacional</p>
            </div>
            <p className="text-xs text-[#B3ABA0] tabular-nums leading-relaxed">
              Seg. 13:00 – 22:00 · Ter. a Sex. 10:00 – 22:00<br />
              Sáb. 10:00 – 18:00 · Dom. Encerrado
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="btn-primary w-full sm:w-auto"
              >
                <span>Agendar Horário</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Legal & agency credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B3ABA0]">
          <p>
            © {new Date().getFullYear()} Rota Do Corte. Website por{" "}
            <a
              href="https://pdagencydigital.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C89B58] hover:text-[#F5F1EA] underline underline-offset-2 transition-colors"
            >
              P&amp;D Agency
            </a>.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <button type="button" onClick={onOpenPrivacy} className="hover:text-[#F5F1EA] underline underline-offset-2 cursor-pointer">
              Privacidade
            </button>
            <button type="button" onClick={onOpenPrivacy} className="hover:text-[#F5F1EA] underline underline-offset-2 cursor-pointer">
              Cookies
            </button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("reset_cookie_consent"))}
              className="hover:text-[#F5F1EA] underline underline-offset-2 cursor-pointer"
            >
              Gerir Cookies
            </button>
            <button type="button" onClick={onOpenTerms} className="hover:text-[#F5F1EA] underline underline-offset-2 cursor-pointer">
              Termos
            </button>
            <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F1EA] underline underline-offset-2">
              Livro de Reclamações
            </a>
            <a href="https://www.cniacc.pt" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F1EA] underline underline-offset-2">
              RAL
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
