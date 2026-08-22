import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useInView } from "../../hooks/useInView";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "O que é o dermaplaning e quais os seus benefícios?",
    answer: "O dermaplaning é um procedimento de esfoliação física que utiliza uma lâmina especial para remover as células mortas da pele e os pelos faciais mais finos. Os benefícios incluem textura mais suave, melhor absorção de produtos, redução de linhas finas e uma aplicação de maquiagem mais uniforme.",
  },
  {
    question: "Com que frequência posso fazer limpeza de pele?",
    answer: "Recomenda-se fazer limpeza de pele profissional a cada 30 a 45 dias, dependendo do seu tipo de pele. Peles oleosas ou com tendência a acne podem se beneficiar de sessões mais frequentes, enquanto peles secas ou sensíveis podem necessitar de intervalos maiores.",
  },
  {
    question: "A maquiagem personalizada dura quanto tempo na pele?",
    answer: "A duração da maquiagem personalizada varia conforme o tipo de pele, produtos utilizados e condições ambientais. Em geral, pode durar de 8 a 12 horas com a aplicação correta de primers e fixadores. Para eventos especiais, podemos utilizar técnicas específicas que garantem ainda mais durabilidade.",
  },
  {
    question: "O brow lamination é indicado para todos os tipos de sobrancelhas?",
    answer: "O brow lamination é versátil e pode beneficiar diversos tipos de sobrancelhas, especialmente aquelas que são muito espessas, rebeldes ou com falhas. No entanto, não é recomendado para pessoas com pele extremamente sensível, alergias a determinados produtos ou com condições dermatológicas ativas na região.",
  },
  {
    question: "Preciso ter algum preparo antes dos procedimentos faciais?",
    answer: "Sim, é recomendado evitar exposição solar intensa na semana anterior, suspender o uso de produtos com ativos como retinol e ácidos 48h antes, e informar sobre quaisquer alergias ou condições de pele. É importante também estar bem hidratado e comparecer sem maquiagem para procedimentos faciais.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [ref, isInView] = useInView();

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="FAQ"
      className={`w-full py-16 md:py-32 px-4 md:px-8 lg:px-16 xl:px-24 bg-white section-hidden ${isInView ? "section-visible" : ""}`}
    >
      {/* Cabeçalho */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium [font-family:'Playfair_Display',serif] text-[#444444] mb-4">
          Perguntas frequentes
        </h2>
        <p className="text-lg md:text-xl font-medium [font-family:'Inter',sans-serif] text-[#444444] tracking-wider">
          Tire suas dúvidas antes de agendar
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-tiffany to-linearTiffany mx-auto mt-6 rounded-full" />
      </div>

      {/* Accordion */}
      <div className="max-w-3xl mx-auto flex flex-col gap-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? "border-tiffany shadow-md"
                  : "border-[#b2f4f6] shadow-sm hover:shadow-md hover:border-tiffany/50"
              }`}
            >
              {/* Pergunta */}
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white"
              >
                <span className={`[font-family:'Playfair_Display',serif] font-semibold text-lg md:text-xl leading-snug transition-colors duration-300 ${
                  isOpen ? "text-tiffany" : "text-[#444444]"
                }`}>
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  strokeWidth={2}
                  className={`flex-shrink-0 text-tiffany transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Resposta */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 border-t border-[#e8f9fa]">
                  <p className="[font-family:'Inter',sans-serif] text-base md:text-lg text-[#555555] leading-8 mt-4 text-justify">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
