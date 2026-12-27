import { useState } from "react";
import { Navigation, Copy, Check, ArrowUpRight } from "lucide-react";
import { shopInfo } from "../data/services";
import { useTheme } from "../context/ThemeContext";

export default function LocationHours() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(shopInfo.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const border = isDark ? "border-[#F5F1EA]/12" : "border-[#171512]/14";
  const ink = isDark ? "text-[#F5F1EA]" : "text-[#171512]";
  const muted = isDark ? "text-[#B3ABA0]" : "text-[#575047]";
  const accent = isDark ? "text-[#C89B58]" : "text-[#8F6830]";

  const scheduleRows = [
    { day: "Segunda-feira", hours: "13:00 – 22:00" },
    { day: "Terça a Sexta", hours: "10:00 – 22:00" },
    { day: "Sábado", hours: "10:00 – 18:00" },
    { day: "Pausa almoço (Ter. a Sáb.)", hours: "13:00 – 14:00", note: true },
    { day: "Domingo", hours: "Encerrado", note: true }
  ];

  return (
    <section
      id="localizacao"
      className={`py-20 sm:py-28 lg:py-32 border-b transition-colors duration-200 ${
        isDark ? "bg-[#151310]" : "bg-[#EDE8DE]"
      } ${border}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14 space-y-4">
          <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${accent}`}>
            Localização &amp; Horário
          </p>
          <h2 className={`font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.06] ${ink}`}>
            Onde estamos no Paião
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Clean typographic info column (no boxed card) */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-3">
              <p className={`text-xs font-semibold uppercase tracking-[0.1em] ${accent}`}>
                Morada
              </p>
              <p className={`font-serif text-xl sm:text-2xl leading-snug ${ink}`}>
                {shopInfo.address}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={shopInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={isDark ? "btn-primary" : "btn-primary-light"}
                >
                  <Navigation className="w-4 h-4" />
                  <span>Abrir no GPS</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className={isDark ? "btn-secondary-dark" : "btn-secondary-light"}
                >
                  {copied ? <Check className="w-4 h-4 text-[#C89B58]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? "Copiada" : "Copiar morada"}</span>
                </button>
              </div>
            </div>

            <div className={`pt-8 border-t space-y-2 ${border}`}>
              <p className={`text-xs font-semibold uppercase tracking-[0.1em] ${accent}`}>
                Telefone
              </p>
              <a
                href={`tel:${shopInfo.phoneClean}`}
                className={`font-serif text-2xl sm:text-3xl tabular-nums block transition-colors ${ink} ${
                  isDark ? "hover:text-[#C89B58]" : "hover:text-[#8F6830]"
                }`}
              >
                {shopInfo.phone}
              </a>
              <p className={`text-xs ${muted}`}>
                Chamada para a rede móvel nacional.
              </p>
            </div>

            <div className={`pt-8 border-t space-y-3 ${border}`}>
              <p className={`text-xs font-semibold uppercase tracking-[0.1em] ${accent}`}>
                Horário
              </p>
              <table className="w-full text-sm">
                <tbody className={`divide-y ${border}`}>
                  {scheduleRows.map((row) => (
                    <tr key={row.day}>
                      <td className={`py-2.5 pr-4 ${row.note ? muted : `${ink} font-medium`}`}>
                        {row.day}
                      </td>
                      <td className={`py-2.5 text-right tabular-nums whitespace-nowrap ${
                        row.note ? muted : `${accent} font-semibold`
                      }`}>
                        {row.hours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Clean map frame */}
          <div className="lg:col-span-7 space-y-3">
            <div className={`rounded-[4px] overflow-hidden border ${border} ${
              isDark ? "bg-[#191714]" : "bg-[#F6F3EC]"
            }`}>
              <iframe
                title="Localização Rota Do Corte no Paião, Figueira da Foz"
                src="https://maps.google.com/maps?q=40.0704142,-8.8054765&hl=pt&z=16&output=embed"
                width="100%"
                height="460"
                className="w-full h-[360px] sm:h-[460px] border-0 block"
                loading="lazy"
                allowFullScreen
              />
            </div>

            <div className="flex items-center justify-between gap-4 text-xs">
              <span className={muted}>{shopInfo.addressShort}</span>
              <a
                href={shopInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 font-semibold uppercase tracking-[0.08em] ${accent} hover:underline`}
              >
                <span>Ver rota no Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
