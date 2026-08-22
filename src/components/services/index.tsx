import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Scissors, Palette, Wand2, Flower2, Wind, Zap, Waves } from "lucide-react";
import { useInView } from "../../hooks/useInView";

const serviceIcons: Record<number, React.ReactNode> = {
  1: <Sparkles size={36} strokeWidth={1.25} className="text-white drop-shadow" />,
  2: <Scissors size={36} strokeWidth={1.25} className="text-white drop-shadow" />,
  3: <Palette size={36} strokeWidth={1.25} className="text-white drop-shadow" />,
  4: <Wand2 size={36} strokeWidth={1.25} className="text-white drop-shadow" />,
  5: <Flower2 size={36} strokeWidth={1.25} className="text-white drop-shadow" />,
  6: <Wind size={36} strokeWidth={1.25} className="text-white drop-shadow" />,
  7: <Zap size={36} strokeWidth={1.25} className="text-white drop-shadow" />,
  8: <Waves size={36} strokeWidth={1.25} className="text-white drop-shadow" />,
};

const services = [
  {
    id: 1,
    title: "Limpeza de pele",
    icon: 1,
    mainDescription: (
      <>
        <span className="font-semibold text-[#00c2cb]">Higienização</span>,{" "}
        <span className="font-semibold text-[#00c2cb]">esfoliação</span> e{" "}
        <span className="font-semibold text-[#00c2cb]">hidratação</span> feitas
        com conforto e cuidado. Um{" "}
        <span className="font-semibold text-[#00c2cb]">atendimento personalizado</span>{" "}
        para as necessidades da sua pele.
      </>
    ),
    extra: { label: "Bônus", text: "SPA facial + massagem relaxante facial." },
  },
  {
    id: 2,
    title: "Dermaplaning",
    icon: 2,
    mainDescription: (
      <>
        Promove a <span className="font-semibold text-[#00c2cb]">remoção</span> da
        camada superficial ressecada,{" "}
        <span className="font-semibold text-[#00c2cb]">elimina os pelinhos</span> e{" "}
        <span className="font-semibold text-[#00c2cb]">potencializa a absorção</span>{" "}
        dos cosméticos com limpeza e hidratação profunda.
      </>
    ),
    extra: { label: "Bônus", text: "Limpeza de pele + drenagem facial." },
  },
  {
    id: 3,
    title: "Maquiagem",
    icon: 3,
    mainDescription: (
      <>
        Realce sua beleza com{" "}
        <span className="font-semibold text-[#00c2cb]">técnicas adequadas</span>{" "}
        para cada ocasião, em uma maquiagem{" "}
        <span className="font-semibold text-[#00c2cb]">feita sob medida</span>{" "}
        para você.
      </>
    ),
    extra: null,
  },
  {
    id: 4,
    title: "Design de sobrancelhas",
    icon: 4,
    mainDescription: (
      <>
        Design personalizado para{" "}
        <span className="font-semibold text-[#00c2cb]">realçar sua beleza natural</span>{" "}
        e harmonia ao rosto.
      </>
    ),
    extra: { label: "Combos", text: "Design + SPA labial · Design + Buço · Design + brow lamination" },
  },
  {
    id: 5,
    title: "SPA da pele",
    icon: 5,
    mainDescription: (
      <>
        Tratamento completo para{" "}
        <span className="font-semibold text-[#00c2cb]">revitalizar sua pele</span>{" "}
        com produtos naturais e técnicas relaxantes.
      </>
    ),
    extra: { label: "Bônus", text: "Massagem facial + Máscara hidratante." },
  },
  {
    id: 6,
    title: "Massagem relaxante",
    icon: 6,
    mainDescription: (
      <>
        Alívio do estresse e tensão muscular com{" "}
        <span className="font-semibold text-[#00c2cb]">movimentos suaves</span>{" "}
        e óleos essenciais.
      </>
    ),
    extra: { label: "Bônus", text: "Aromaterapia + Pedras quentes." },
  },
  {
    id: 7,
    title: "Massagem modeladora",
    icon: 7,
    mainDescription: (
      <>
        Técnica que auxilia na{" "}
        <span className="font-semibold text-[#00c2cb]">redução de medidas</span>{" "}
        e melhora o contorno corporal.
      </>
    ),
    extra: { label: "Bônus", text: "Esfoliação corporal + Bandagem." },
  },
  {
    id: 8,
    title: "Massagem linfática",
    icon: 8,
    mainDescription: (
      <>
        Drenagem que facilita a{" "}
        <span className="font-semibold text-[#00c2cb]">eliminação de toxinas</span>{" "}
        e reduz o inchaço corporal.
      </>
    ),
    extra: { label: "Bônus", text: "Escalda pés + Chá desintoxicante." },
  },
];

export default function ServicesCarousel() {
  const [sectionRef, isInView] = useInView();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, services.length - visibleCount);
  const next = () => setCurrentIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setCurrentIndex((i) => (i === 0 ? maxIndex : i - 1));

  const visible = Array.from({ length: visibleCount }, (_, i) =>
    services[(currentIndex + i) % services.length]
  );

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      id="servicos"
      className={`w-full py-16 md:py-32 px-4 md:px-8 lg:px-16 xl:px-24 bg-white section-hidden ${isInView ? "section-visible" : ""}`}
    >
      {/* Cabeçalho */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium [font-family:'Playfair_Display',serif] text-[#444444] mb-4">
          Conheça nossos serviços mais procurados
        </h2>
        <p className="text-lg md:text-xl font-medium [font-family:'Inter',sans-serif] text-[#444444] tracking-wider">
          Realce sua beleza e relaxe sua mente
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-tiffany to-linearTiffany mx-auto mt-6 rounded-full" />
      </div>

      {/* Carrossel */}
      <div className="relative max-w-6xl mx-auto">
        {/* Botões de navegação */}
        <button
          onClick={prev}
          className="absolute -left-6 md:-left-14 top-1/2 -translate-y-1/2 z-10 bg-white border border-[#b2f4f6] rounded-full p-3 shadow-md hover:shadow-lg hover:border-tiffany transition-all duration-300"
          aria-label="Serviço anterior"
        >
          <ChevronLeft size={22} className="text-[#00c2cb]" />
        </button>
        <button
          onClick={next}
          className="absolute -right-6 md:-right-14 top-1/2 -translate-y-1/2 z-10 bg-white border border-[#b2f4f6] rounded-full p-3 shadow-md hover:shadow-lg hover:border-tiffany transition-all duration-300"
          aria-label="Próximo serviço"
        >
          <ChevronRight size={22} className="text-[#00c2cb]" />
        </button>

        {/* Cards */}
        <div className="flex gap-4 md:gap-6">
          {visible.map((service) => (
            <div
              key={service.id}
              className="flex-1 bg-white rounded-3xl border border-[#b2f4f6] shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Header do card — gradiente com emoji */}
              <div className="bg-gradient-to-br from-tiffany to-linearTiffany flex flex-col items-center justify-center py-10 px-6 relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="mb-3">{serviceIcons[service.icon]}</div>
                <h3 className="[font-family:'Playfair_Display',serif] font-bold text-white text-xl md:text-2xl text-center leading-tight">
                  {service.title}
                </h3>
              </div>

              {/* Corpo do card */}
              <div className="flex flex-col flex-1 px-6 pt-5 pb-6 gap-4">
                <p className="[font-family:'Inter',sans-serif] text-base md:text-lg text-[#555555] leading-7 text-justify">
                  {service.mainDescription}
                </p>

                {service.extra && (
                  <div className="mt-auto border-t border-[#e8f9fa] pt-4">
                    <p className="[font-family:'Inter',sans-serif] text-sm font-semibold text-[#00c2cb] uppercase tracking-wider mb-1">
                      {service.extra.label}
                    </p>
                    <p className="[font-family:'Inter',sans-serif] text-base text-[#555555]">
                      {service.extra.text}
                    </p>
                  </div>
                )}

                <a
                  href="https://api.whatsapp.com/message/NXKDWYFV7D5UF1?autoload=1&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer mt-auto text-center bg-gradient-to-r from-tiffany to-linearTiffany text-white font-medium py-2.5 px-6 rounded-full text-sm hover:opacity-90 hover:scale-[1.02] transition-all duration-300 shadow-sm"
                >
                  Agendar atendimento
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Indicadores */}
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? "w-6 h-2 bg-tiffany"
                  : "w-2 h-2 bg-gray-300 hover:bg-tiffany/50"
              }`}
              aria-label={`Grupo ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
