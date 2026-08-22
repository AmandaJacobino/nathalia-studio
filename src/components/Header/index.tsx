import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const controlHeader = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false)
        if (menuOpen) {
          setMenuOpen(false)
        }
      } else {
        setVisible(true)
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', controlHeader)
    return () => window.removeEventListener('scroll', controlHeader)
  }, [lastScrollY, menuOpen])

  return (
    <header id="header" className={`w-full bg-gradient-to-r from-[#00c1cbdc] to-[#00c1cb8c] shadow-md px-4 py-4 sticky top-0 z-30 transition-transform duration-300 ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">

          {/* Espaçador mobile (mesmo tamanho do hambúrguer) — some no desktop */}
          <div className="w-7 sm:hidden" />

          {/* LOGO — centralizado no mobile, à esquerda no desktop */}
          <div className="flex flex-col items-center justify-center sm:mr-auto">
            <img
              src="/src/assets/imagens/logo-nc-sem-fundo.png"
              alt="Logo Nathalia Credidio"
              className="h-12 w-auto"
            />
            <div className="flex flex-col items-center">
              <div className="text-white text-xl font-logo font-light tracking-widest leading-none mb-1">
                NATHALIA CREDIDIO
              </div>
              <div className="w-56 h-px bg-white mx-auto mb-1"></div>
              <div className="text-white text-xs tracking-[4px] uppercase font-extralight text-center w-full">
                studio
              </div>
            </div>
          </div>

          {/* MENU DESKTOP */}
          <div className="hidden sm:flex items-center gap-6">
            <nav className="flex items-center gap-6 text-white text-lg font-medium font-body">
              {['sobre', 'servicos', 'depoimentos', 'contato'].map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="transition-colors duration-300 relative group"
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-white/80 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>
            <a
              href="https://api.whatsapp.com/message/NXKDWYFV7D5UF1?autoload=1&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer bg-white text-tiffany font-medium py-2.5 px-8 rounded-full text-lg border-2 border-transparent hover:border-tiffany shadow-sm hover:shadow-lg hover:scale-[1.03] transition-all duration-300 ml-4"
            >
              Agendar atendimento
            </a>
          </div>

          {/* HAMBÚRGUER MOBILE */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            className="sm:hidden group z-50"
          >
            {menuOpen ? (
              <X size={28} className="text-white group-active:text-tiffany transition-colors duration-300" />
            ) : (
              <Menu size={28} className="text-white group-active:text-tiffany transition-colors duration-300" />
            )}
          </button>
        </div>

        {/* MENU MOBILE DROPDOWN */}
        <div
          className={`absolute left-0 right-0 bg-white shadow-lg rounded-b-lg transition-all duration-300 overflow-hidden ${
            menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-6 py-4">
            <nav className="flex flex-col items-center gap-4 text-textColor text-lg font-medium font-body">
              {['sobre', 'servicos', 'depoimentos', 'contato'].map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="relative group py-2 w-full text-center text-tiffany transition-colors duration-300"
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-tiffany transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
              <a
                href="https://api.whatsapp.com/message/NXKDWYFV7D5UF1?autoload=1&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-shimmer mt-2 w-full bg-gradient-to-tr from-tiffany to-linearTiffany text-white font-medium py-3 rounded-full text-base border-2 border-transparent hover:from-white hover:to-white hover:text-tiffany hover:border-tiffany shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 text-center"
              >
                Agendar atendimento
              </a>
            </nav>
          </div>
        </div>
    </header>
  )
}
