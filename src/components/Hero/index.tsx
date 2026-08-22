import { useState, useEffect } from 'react';

const images = [
  "src/assets/imagens/foto-studio01.jpeg",
  "src/assets/imagens/foto-studio02.jpeg",
  "src/assets/imagens/foto-studio03.jpeg",
];

const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full relative overflow-hidden h-screen flex flex-col">
      {/* Imagens empilhadas — crossfade */}
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`Estúdio Nathalia Credidio - Slide ${i + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Overlay geral */}
      <div className="absolute inset-0 bg-black/25" />
      {/* Gradiente escuro na base para destacar o conteúdo */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

      {/* Conteúdo central */}
      <div className="relative z-20 flex flex-col items-center justify-end flex-1 px-6 pb-36 sm:pb-40 text-center">
        {/* Título */}
        <h2
          className="font-title font-light text-3xl sm:text-4xl lg:text-5xl text-white tracking-wide mb-4 drop-shadow-lg [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]"
          style={{ animation: 'fadeInUp 0.8s ease 0.2s both' }}
        >
          Sua beleza é o melhor padrão
        </h2>

        {/* Parágrafo */}
        <p
          className="text-white mb-8 text-base sm:text-lg max-w-2xl [text-shadow:0_1px_8px_rgba(0,0,0,0.7)]"
          style={{ animation: 'fadeInUp 0.8s ease 0.5s both' }}
        >
          Estúdio especializado em tratamentos faciais, corporais e bem-estar
        </p>

        {/* Botões */}
        <div
          className="flex justify-center items-center gap-4 flex-wrap"
          style={{ animation: 'fadeInUp 0.8s ease 0.8s both' }}
        >
          <a
            href="https://api.whatsapp.com/message/NXKDWYFV7D5UF1?autoload=1&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer bg-tiffany text-white font-medium py-3 px-10 rounded-full text-base border-2 border-transparent hover:bg-white hover:text-tiffany hover:border-tiffany hover:scale-[1.04] transition-all duration-300 shadow-lg"
          >
            Agendar atendimento
          </a>
          <a
            href="#servicos"
            className="btn-shimmer bg-white/15 text-white font-medium py-3 px-10 rounded-full text-base border-2 border-white/60 hover:bg-white hover:text-tiffany hover:border-white hover:scale-[1.04] transition-all duration-300 shadow-lg backdrop-blur-sm"
          >
            Conheça nossos serviços
          </a>
        </div>
      </div>
    </div>
  );
};

export default App;
