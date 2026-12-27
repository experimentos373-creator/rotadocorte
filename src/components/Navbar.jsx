import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, ChevronDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { FlagPT, FlagGB, FlagES, FlagFR } from "./Flags";

export default function Navbar({ onOpenBooking }) {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const languages = [
    { code: "pt", label: "PT", fullName: "Português", FlagComponent: FlagPT },
    { code: "en", label: "EN", fullName: "English", FlagComponent: FlagGB },
    { code: "es", label: "ES", fullName: "Español", FlagComponent: FlagES },
    { code: "fr", label: "FR", fullName: "Français", FlagComponent: FlagFR }
  ];

  const currentLang = languages.find((l) => l.code === lang) || languages[0];

  const scrollTo = (e, id) => {
    if (location.pathname !== "/") return;
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  const isDark = theme === "dark";
  const borderClass = isDark ? "border-[#F5F1EA]/12" : "border-[#171512]/14";
  const bgClass = isDark
    ? isScrolled
      ? "bg-[#11100E]/96"
      : "bg-[#11100E]/90"
    : isScrolled
      ? "bg-[#F6F3EC]/96"
      : "bg-[#F6F3EC]/90";

  return (
    <header className={`sticky top-0 z-50 w-full border-b backdrop-blur-sm transition-colors duration-150 ${bgClass} ${borderClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 h-16 sm:h-[72px]">
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 rounded-[4px]"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <img
              src="/images/logo.png"
              alt="Rota Do Corte"
              width="36"
              height="36"
              className="w-9 h-9 object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className={`font-serif text-base sm:text-lg font-bold tracking-tight whitespace-nowrap ${
                isDark ? "text-[#F5F1EA]" : "text-[#171512]"
              }`}>
                Rota Do Corte
              </span>
              <span className={`text-xs uppercase tracking-[0.12em] mt-0.5 whitespace-nowrap ${
                isDark ? "text-[#B3ABA0]" : "text-[#575047]"
              }`}>
                Paião
              </span>
            </div>
          </Link>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.1em] font-semibold">
            {[
              { id: "servicos", label: t.nav.services },
              { id: "sobre", label: t.nav.artist },
              { id: "ozonio", label: t.nav.experience },
              { id: "galeria", label: t.nav.gallery },
              { id: "localizacao", label: t.nav.location }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollTo(e, item.id)}
                className={`py-2 transition-colors whitespace-nowrap ${
                  isDark
                    ? "text-[#B3ABA0] hover:text-[#F5F1EA]"
                    : "text-[#575047] hover:text-[#171512]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className={`min-h-[40px] min-w-[40px] rounded-[4px] border flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? "border-[#F5F1EA]/15 text-[#F5F1EA] hover:border-[#C89B58]"
                  : "border-[#171512]/18 text-[#171512] hover:border-[#8F6830]"
              }`}
              title={isDark ? "Mudar para modo claro" : "Mudar para modo escuro"}
              aria-label={isDark ? "Mudar para modo claro" : "Mudar para modo escuro"}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                aria-expanded={langDropdownOpen}
                aria-label="Selecionar idioma"
                className={`min-h-[40px] px-3 rounded-[4px] border flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  isDark
                    ? "border-[#F5F1EA]/15 text-[#F5F1EA] hover:border-[#C89B58]"
                    : "border-[#171512]/18 text-[#171512] hover:border-[#8F6830]"
                }`}
              >
                <currentLang.FlagComponent className="w-4 h-3 shrink-0" />
                <span>{currentLang.label}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {langDropdownOpen && (
                <div
                  className={`absolute right-0 mt-1.5 w-36 py-1 rounded-[4px] border z-50 ${
                    isDark
                      ? "bg-[#191714] border-[#F5F1EA]/15 text-[#F5F1EA]"
                      : "bg-[#F6F3EC] border-[#171512]/18 text-[#171512]"
                  }`}
                  onMouseLeave={() => setLangDropdownOpen(false)}
                >
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                        lang === l.code
                          ? isDark
                            ? "bg-[#C89B58]/15 text-[#C89B58] font-bold"
                            : "bg-[#8F6830]/12 text-[#8F6830] font-bold"
                          : isDark
                            ? "text-[#B3ABA0] hover:text-[#F5F1EA] hover:bg-[#F5F1EA]/5"
                            : "text-[#575047] hover:text-[#171512] hover:bg-[#171512]/5"
                      }`}
                    >
                      <l.FlagComponent className="w-4 h-3 shrink-0" />
                      <span>{l.fullName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className={`${isDark ? "btn-primary" : "btn-primary-light"} !min-h-[40px] !px-4 !py-2`}
            >
              <span>{t.nav.bookNow}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className={`min-h-[40px] min-w-[40px] rounded-[4px] border flex items-center justify-center cursor-pointer ${
                isDark
                  ? "border-[#F5F1EA]/15 text-[#F5F1EA]"
                  : "border-[#171512]/18 text-[#171512]"
              }`}
              aria-label={isDark ? "Mudar para modo claro" : "Mudar para modo escuro"}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`min-h-[40px] min-w-[40px] rounded-[4px] border flex items-center justify-center cursor-pointer ${
                isDark
                  ? "border-[#F5F1EA]/15 text-[#F5F1EA]"
                  : "border-[#171512]/18 text-[#171512]"
              }`}
              aria-expanded={mobileMenuOpen}
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className={`lg:hidden border-t px-4 py-5 space-y-5 ${
          isDark
            ? "bg-[#11100E] border-[#F5F1EA]/12 text-[#F5F1EA]"
            : "bg-[#F6F3EC] border-[#171512]/14 text-[#171512]"
        }`}>
          <nav className="flex flex-col divide-y divide-current/10">
            {[
              { id: "servicos", label: t.nav.services },
              { id: "sobre", label: t.nav.artist },
              { id: "ozonio", label: t.nav.experience },
              { id: "galeria", label: t.nav.gallery },
              { id: "localizacao", label: t.nav.location }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollTo(e, item.id)}
                className="py-3 text-base font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div>
            <p className={`text-xs uppercase tracking-[0.1em] font-semibold mb-2.5 ${
              isDark ? "text-[#B3ABA0]" : "text-[#575047]"
            }`}>
              Idioma
            </p>
            <div className="grid grid-cols-2 gap-2">
              {languages.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    setLang(l.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`min-h-[42px] px-3 rounded-[4px] border text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                    lang === l.code
                      ? isDark
                        ? "border-[#C89B58] text-[#C89B58] bg-[#C89B58]/10"
                        : "border-[#8F6830] text-[#8F6830] bg-[#8F6830]/10"
                      : isDark
                        ? "border-[#F5F1EA]/15 text-[#B3ABA0]"
                        : "border-[#171512]/18 text-[#575047]"
                  }`}
                >
                  <l.FlagComponent className="w-4 h-3 shrink-0" />
                  <span>{l.fullName}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className={`w-full ${isDark ? "btn-primary" : "btn-primary-light"}`}
          >
            <span>{t.nav.bookNow}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
