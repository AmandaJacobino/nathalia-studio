import React from "react";
import { Clock, MapPin, Mail, AlertCircle } from "lucide-react";
import { useInView } from "../../hooks/useInView";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [ref, isInView] = useInView();

  return (
    <footer
      ref={ref as React.RefObject<HTMLElement>}
      id="contato"
      className={`w-full section-hidden ${isInView ? "section-visible" : ""}`}
      style={{ background: "linear-gradient(135deg, #007a80 0%, #009aa0 50%, #00c2cb 100%)" }}
    >
      <div className="max-w-6xl mx-auto py-16 px-4 md:px-8 lg:px-16 xl:px-24 flex flex-col gap-12">

        {/* Mapa — largura total */}
        <div>
          <h3 className="[font-family:'Playfair_Display',serif] text-white text-xl font-semibold mb-4">
            Como nos encontrar
          </h3>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.0249876991747!2d-47.45894742391588!3d-23.498621259686637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c58abceb48f303%3A0xe3cea33527536979!2sR.%20Catalunha%2C%20212%20-%20Vila%20Hortencia%2C%20Sorocaba%20-%20SP%2C%2018020-268!5e0!3m2!1spt-BR!2sbr!4v1716084847957!5m2!1spt-BR!2sbr"
            className="w-full h-52 rounded-2xl border-0 shadow-lg opacity-90"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização do estúdio"
          />
        </div>

        {/* Informações em grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Coluna 1 — Horário e Endereço */}
          <div className="flex flex-col gap-8">
            <h3 className="[font-family:'Playfair_Display',serif] text-white text-xl font-semibold">
              Informações
            </h3>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <Clock size={18} strokeWidth={1.5} className="text-white" />
              </div>
              <div>
                <p className="[font-family:'Inter',sans-serif] text-white font-semibold text-base mb-1">
                  Horário de Atendimento
                </p>
                <p className="[font-family:'Inter',sans-serif] text-white/80 text-base">
                  Seg a Sex: 9h às 18h
                </p>
                <p className="[font-family:'Inter',sans-serif] text-white/80 text-base">
                  Sábado: 9h às 15h
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} strokeWidth={1.5} className="text-white" />
              </div>
              <div>
                <p className="[font-family:'Inter',sans-serif] text-white font-semibold text-base mb-1">
                  Endereço
                </p>
                <p className="[font-family:'Inter',sans-serif] text-white/80 text-base">
                  Rua Catalunha, 212<br />
                  Vila Hortencia — Sorocaba/SP
                </p>
              </div>
            </div>
          </div>

          {/* Coluna 2 — Contato */}
          <div className="flex flex-col gap-8">
            <h3 className="[font-family:'Playfair_Display',serif] text-white text-xl font-semibold">
              Contato
            </h3>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 448 512">
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                </svg>
              </div>
              <div>
                <p className="[font-family:'Inter',sans-serif] text-white font-semibold text-base mb-1">
                  WhatsApp
                </p>
                <a
                  href="https://api.whatsapp.com/message/NXKDWYFV7D5UF1?autoload=1&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="[font-family:'Inter',sans-serif] text-white/80 text-base hover:text-white transition-colors duration-200"
                >
                  (15) 99113-1580
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <Mail size={18} strokeWidth={1.5} className="text-white" />
              </div>
              <div>
                <p className="[font-family:'Inter',sans-serif] text-white font-semibold text-base mb-1">
                  E-mail
                </p>
                <a
                  href="mailto:nahcredidio@gmail.com"
                  className="[font-family:'Inter',sans-serif] text-white/80 text-base hover:text-white transition-colors duration-200"
                >
                  nahcredidio@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <AlertCircle size={18} strokeWidth={1.5} className="text-white" />
              </div>
              <p className="[font-family:'Inter',sans-serif] text-white/80 text-base mt-2">
                Atendimento com hora marcada.
              </p>
            </div>
          </div>
        </div>

        {/* Divisor */}
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="[font-family:'Inter',sans-serif] text-white/60 text-sm">
            © {currentYear} Nathalia Credidio Studio — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
