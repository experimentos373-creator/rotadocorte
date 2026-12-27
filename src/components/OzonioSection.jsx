import React, { useRef, useState } from "react";
import { ArrowUpRight, Volume2, VolumeX, Play, Pause } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

export default function OzonioSection({ onOpenBooking }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const benefits = [
    {
      num: "01",
      title: t.ozone?.benefit1Title || "Abertura dos Poros & Suavidade",
      desc: t.ozone?.benefit1Desc || "O vapor aquecido amolece os pelos mais resistentes, permitindo um deslize suave da navalha sem puxões ou irritações."
    },
    {
      num: "02",
      title: t.ozone?.benefit2Title || "Ação Antibacteriana & Anti-Foliculite",
      desc: t.ozone?.benefit2Desc || "As propriedades do ozónio purificam a epiderme, eliminam bactérias e previnem borbulhas ou pelos encravados."
    },
    {
      num: "03",
      title: t.ozone?.benefit3Title || "Toalha Quente Aromática & Hidratação",
      desc: t.ozone?.benefit3Desc || "Infusão de toalha de algodão aquecida com óleos essenciais para cuidado dérmico e relaxamento profundo."
    }
  ];

  const border = isDark ? "border-[#F5F1EA]/12" : "border-[#171512]/14";
  const ink = isDark ? "text-[#F5F1EA]" : "text-[#171512]";
  const muted = isDark ? "text-[#B3ABA0]" : "text-[#575047]";
  const accent = isDark ? "text-[#C89B58]" : "text-[#8F6830]";

  return (
    <section
      id="ozonio"
      className={`py-20 sm:py-28 lg:py-36 border-b transition-colors duration-200 ${
        isDark ? "bg-[#151310]" : "bg-[#EDE8DE]"
      } ${border}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Direct real video without card-inside-card wrapper */}
          <div className="lg:col-span-5">
            <div className={`rounded-[4px] overflow-hidden border aspect-[4/5] relative bg-[#11100E] ${border}`}>
              <video
                ref={videoRef}
                src="/videos/barbaterapia.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                className="w-full h-full object-cover object-center cursor-pointer"
                onClick={togglePlay}
              />

              <div className="absolute bottom-3 right-3 flex items-center gap-2 z-10">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="min-h-[40px] min-w-[40px] rounded-[4px] bg-[#11100E]/85 hover:bg-[#11100E] text-[#F5F1EA] border border-[#F5F1EA]/20 flex items-center justify-center transition-colors cursor-pointer"
                  title={isMuted ? "Ativar som" : "Desativar som"}
                  aria-label={isMuted ? "Ativar som do vídeo" : "Desativar som do vídeo"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#C89B58]" />}
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  className="min-h-[40px] min-w-[40px] rounded-[4px] bg-[#11100E]/85 hover:bg-[#11100E] text-[#F5F1EA] border border-[#F5F1EA]/20 flex items-center justify-center transition-colors cursor-pointer"
                  title={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
                  aria-label={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-[#C89B58]" />}
                </button>
              </div>
            </div>
          </div>

          {/* Editorial numbered ritual list */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${accent}`}>
                Especialidade
              </p>
              <h2 className={`font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.06] ${ink}`}>
                {t.ozone?.titlePrefix || "Barbaterapia com"}{" "}
                <span className={accent}>
                  {t.ozone?.titleHighlight || "Vaporizador de Ozónio"}
                </span>
              </h2>
              <p className={`text-base sm:text-lg leading-relaxed max-w-[62ch] ${muted}`}>
                {t.ozone?.description}
              </p>
            </div>

            <ol className={`divide-y border-y ${border}`}>
              {benefits.map((item) => (
                <li key={item.num} className="py-6 grid grid-cols-12 gap-4 items-baseline">
                  <span className={`col-span-2 sm:col-span-1 font-serif text-lg tabular-nums ${accent}`}>
                    {item.num}
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1">
                    <h3 className={`font-serif text-xl sm:text-2xl font-normal ${ink}`}>
                      {item.title}
                    </h3>
                    <p className={`text-sm sm:text-base leading-relaxed max-w-[58ch] ${muted}`}>
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenBooking({ id: "corte-barba-terapia", name: "Corte e Barba Terapia", priceFormatted: "17,00 €" })}
                className={isDark ? "btn-primary w-full sm:w-auto px-7" : "btn-primary-light w-full sm:w-auto px-7"}
              >
                <span>{t.ozone?.cta || "Agendar Barbaterapia (€ 17)"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
