import React from "react";
import { Star, Quote } from "lucide-react";
import { useInView } from "../../hooks/useInView";

interface Testimonial {
  name: string;
  text: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Paloma Barbosa",
    initials: "PB",
    text: "Experiência incrível! A Nathalia é super atenciosa e profissional. Saí do estúdio me sentindo renovada, com a pele incrível e o astral lá em cima. Recomendo demais!",
  },
  {
    name: "Ana Floriano",
    initials: "AF",
    text: "A Nathalia tem mãos mágicas! O atendimento foi maravilhoso, o ambiente super acolhedor e os resultados foram visíveis já na primeira sessão!",
  },
  {
    name: "Juliana Costa",
    initials: "JC",
    text: "Sem palavras para o cuidado da Nathalia. Cada detalhe é pensado com carinho e profissionalismo. Recomendo de olhos fechados!",
  },
  {
    name: "Mariana Oliveira",
    initials: "MO",
    text: "Fiquei impressionada com a qualidade do atendimento. A Nathalia explicou tudo com calma e me deixou super confortável durante todo o processo.",
  },
];

export default function Testimonials() {
  const [ref, isInView] = useInView();

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="depoimentos"
      className={`w-full py-16 md:py-32 px-4 md:px-8 lg:px-16 xl:px-24 relative overflow-hidden section-hidden ${isInView ? "section-visible" : ""}`}
      style={{ background: "linear-gradient(135deg, #00c2cb 0%, #008f96 60%, #006f75 100%)" }}
    >
      {/* Círculos decorativos de fundo */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      {/* Cabeçalho */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium [font-family:'Playfair_Display',serif] text-white mb-4">
          Depoimentos
        </h2>
        <p className="text-lg md:text-xl font-medium [font-family:'Inter',sans-serif] text-white/80 tracking-wider">
          O que nossas clientes estão dizendo
        </p>
        <div className="w-24 h-1 bg-white/40 mx-auto mt-6 rounded-full" />
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-white/90 rounded-3xl border border-white/60 p-8 flex flex-col gap-5 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300"
          >
            {/* Ícone de aspas */}
            <Quote size={28} strokeWidth={1.5} className="text-tiffany opacity-60" />

            {/* Texto */}
            <p className="[font-family:'Inter',sans-serif] text-base md:text-lg text-[#555555] leading-8 flex-1">
              {t.text}
            </p>

            {/* Autor */}
            <div className="flex items-center gap-4 pt-4 border-t border-[#e8f9fa]">
              {/* Avatar com iniciais */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-tiffany to-linearTiffany flex items-center justify-center flex-shrink-0 shadow-sm">
                <span className="text-white font-semibold text-sm [font-family:'Inter',sans-serif]">
                  {t.initials}
                </span>
              </div>

              <div>
                <h3 className="[font-family:'Playfair_Display',serif] font-bold text-[#444444] text-lg md:text-xl">
                  {t.name}
                </h3>
                <div className="flex gap-0.5 mt-1">
                  {Array(5).fill(0).map((_, idx) => (
                    <Star key={idx} size={14} strokeWidth={0} className="fill-yellow-300 text-yellow-300" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
