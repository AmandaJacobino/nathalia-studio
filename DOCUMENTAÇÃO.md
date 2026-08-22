# Documentação Técnica — Nathalia Credidio Studio

## 1. Introdução

Landing page institucional desenvolvida como projeto de extensão universitária para o **Nathalia Credidio Studio**, estúdio de beleza em Sorocaba/SP. O foco da comunicação está na marca do estúdio — não exclusivamente na profissional — considerando planos de expansão futura.

Objetivo principal: transmitir confiança e acolhimento, refletir a identidade visual da marca e incentivar o agendamento via WhatsApp.

---

## 2. Tecnologias Utilizadas

| Ferramenta | Versão | Papel |
|---|---|---|
| React | 19 | Componentes e estado da interface |
| TypeScript | 5 | Tipagem estática |
| Vite | 6 | Build, dev server e otimização de assets |
| Tailwind CSS | 3 | Estilização com classes utilitárias |
| Lucide React | — | Família de ícones finos e consistentes |

---

## 3. Estrutura de Pastas

```
src/
├── assets/
│   └── imagens/          # Fotos do estúdio, logo, foto da Nathalia
├── components/
│   ├── Header/           # Navbar fixa com scroll-hide e menu mobile
│   ├── Hero/             # Carrossel full-bleed com auto-play
│   ├── About/            # Sobre a fundadora e espaço físico
│   ├── Services/         # Carrossel de serviços com ícones Lucide
│   ├── Testimonials/     # Depoimentos com fundo tiffany
│   ├── FAQ/              # Perguntas frequentes em accordion
│   └── Footer/           # Contato, mapa e rodapé
├── hooks/
│   └── useInView.ts      # Hook genérico de scroll-reveal
├── App.tsx               # Composição de todos os componentes
├── index.css             # Animações globais, shimmer e scrollbar
└── main.tsx              # Ponto de entrada da aplicação
```

---

## 4. Design Tokens (tailwind.config.cjs)

### Cores

| Token | Valor | Uso |
|---|---|---|
| `tiffany` | `#00C2CB` | Cor principal da marca |
| `linearTiffany` | `#00E0E4` | Extremidade clara dos gradientes |
| `textColor` | `#444444` | Texto padrão |
| `card` | `#EAEAEA` | Fundo de cards neutros |

### Fontes

| Token | Família | Uso |
|---|---|---|
| `font-title` | Playfair Display, serif | Títulos e headings |
| `font-body` | Inter, sans-serif | Parágrafos e textos |
| `font-logo` | Cormorant Garamond, serif | Nome da marca na navbar |

As fontes são carregadas via Google Fonts com `<link rel="preconnect">` e `<link rel="preload">` no `index.html` para evitar bloqueio de renderização.

---

## 5. Hook: useInView

**Caminho:** `src/hooks/useInView.ts`

Hook genérico baseado em `IntersectionObserver`. Retorna uma ref e um booleano que se torna `true` quando o elemento entra na viewport. Após ativar, o observer é desconectado para não processar eventos repetidos.

```ts
export function useInView<T extends HTMLElement = HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null)
  const [isInView, setIsInView] = useState(false)
  // ...
  return [ref, isInView] as const
}
```

**Uso nos componentes:**
```tsx
const [ref, isInView] = useInView()
<section ref={ref} className={`section-hidden ${isInView ? 'section-visible' : ''}`}>
```

---

## 6. Animações Globais (index.css)

### Scroll-reveal

```css
.section-hidden  { opacity: 0; transform: translateY(28px); }
.section-visible { animation: fadeInUp 0.7s ease forwards; }
```

Aplicado em todas as seções via `useInView`.

### Shimmer nos botões

```css
.btn-shimmer::after { /* faixa branca translúcida */ }
.btn-shimmer:hover::after { animation: shimmer 0.6s ease forwards; }
```

Aplicado nos botões CTA da navbar, hero e cards de serviços.

### Barra de rolagem

Barra de rolagem personalizada com gradiente tiffany, largura fina (`6px`) e bordas arredondadas. Funciona em navegadores baseados em WebKit (Chrome, Edge, Safari).

---

## 7. Componentes

### Header

**Caminho:** `src/components/Header/index.tsx`

Navbar fixa no topo com gradiente tiffany semi-transparente. Oculta-se ao rolar para baixo e reaparece ao rolar para cima. O handler de scroll usa `useRef` para `lastScrollY` com `{ passive: true }` para não impactar a performance de rolagem.

**Layout mobile:** espaçador | logo centralizada | botão hamburguer  
**Layout desktop:** logo à esquerda | nav + botão à direita

**Menu mobile:** dropdown animado com `max-height` + `opacity`. Fecha automaticamente ao clicar em qualquer link ou ao rolar a página.

**Acessibilidade:** botão hamburguer com `aria-label` e `aria-expanded`.

---

### Hero

**Caminho:** `src/components/Hero/index.tsx`

Carrossel full-bleed que ocupa 100% da viewport (`h-screen`). As 3 imagens ficam empilhadas com `position: absolute` e alternam por `opacity` com `transition-opacity duration-1000`. Auto-play a cada 4 segundos com `setInterval`.

Sobreposições:
- Overlay escuro (`bg-black/25`) para contraste geral
- Gradiente escuro na base (`from-black/75`) para destacar texto e botões

Conteúdo posicionado no terço inferior com animações de entrada escalonadas (`fadeInUp` com delays de 0.2s, 0.5s e 0.8s).

---

### About

**Caminho:** `src/components/About/index.tsx`

Apresenta a fundadora Nathalia com foto, texto e galeria do espaço físico. Layout diferente para mobile e desktop via `md:hidden` / `hidden md:flex`.

Todas as imagens usam `loading="lazy"` e `decoding="async"` por estarem abaixo do fold.

Elemento decorativo: flor opaca no canto direito com `pointer-events-none` e baixa opacidade.

---

### Services

**Caminho:** `src/components/Services/index.tsx`

Carrossel responsivo de serviços usando ícones Lucide (sem imagens):

| Serviço | Ícone |
|---|---|
| Limpeza de pele | `Sparkles` |
| Dermaplaning | `Scissors` |
| Maquiagem | `Palette` |
| Design de sobrancelhas | `Wand2` |
| SPA da pele | `Flower2` |
| Massagem relaxante | `Wind` |
| Massagem modeladora | `Zap` |
| Massagem linfática | `Waves` |

Ícones com `strokeWidth={1.25}` para aparência fina e delicada sobre o header em gradiente tiffany.

Cards visíveis por breakpoint: 1 (mobile) / 2 (tablet) / 3 (desktop). Navegação por botões prev/next e indicadores de posição. Cada card tem botão CTA que abre o WhatsApp.

---

### Testimonials

**Caminho:** `src/components/Testimonials/index.tsx`

Fundo em gradiente tiffany escuro (`#00c2cb → #008f96 → #006f75`) para quebrar a sequência de seções brancas. Cards com `bg-white/90` para alto contraste e legibilidade.

Cada card contém:
- Ícone `Quote` do Lucide como elemento visual
- Texto do depoimento sem itálico, com `leading-8`
- Avatar com iniciais em gradiente tiffany
- Nome em Playfair Display
- 5 estrelas preenchidas com `fill-yellow-300`

Avatares com iniciais substituem fotos, eliminando dependência de assets externos.

---

### FAQ

**Caminho:** `src/components/FAQ/index.tsx`

Accordion com 5 perguntas frequentes. Estado `openIndex` controla qual item está aberto (só um por vez).

A resposta desliza com transição `max-h` + `opacity`. O ícone `ChevronDown` do Lucide gira 180° ao abrir. A pergunta muda de cor para tiffany quando ativa.

**Acessibilidade:** botões com `aria-expanded` e `aria-controls` apontando para o `id` da resposta correspondente.

---

### Footer

**Caminho:** `src/components/Footer/index.tsx`

Fundo em gradiente teal escuro (`#007a80 → #009aa0 → #00c2cb`), diferenciado do gradiente de Depoimentos. Estrutura em duas camadas:

1. **Mapa full-width** do Google Maps com `loading="lazy"` e bordas arredondadas
2. **Grid 2 colunas:** Informações (horário + endereço) | Contato (WhatsApp + e-mail + aviso)

Ícones via Lucide (`Clock`, `MapPin`, `Mail`, `AlertCircle`) em círculos com `bg-white/20`. WhatsApp e e-mail são links clicáveis. O SVG do WhatsApp tem `role="img"` e `aria-label`.

Ano do copyright gerado automaticamente via `new Date().getFullYear()`.

---

## 8. Estilização

### Padrão de seções

Todas as seções seguem o mesmo padrão de scroll-reveal:

```tsx
const [ref, isInView] = useInView()
<section ref={ref} className={`... section-hidden ${isInView ? 'section-visible' : ''}`}>
```

### Cabeçalhos de seção

Título em `font-title`, subtítulo em `font-body`, divisor em gradiente tiffany:

```tsx
<h2 className="font-title text-3xl md:text-5xl text-[#444444]">...</h2>
<p className="font-body text-lg text-[#444444] tracking-wider">...</p>
<div className="w-24 h-1 bg-gradient-to-r from-tiffany to-linearTiffany mx-auto mt-6 rounded-full" />
```

### Botões CTA

```tsx
<a className="btn-shimmer bg-gradient-to-r from-tiffany to-linearTiffany text-white rounded-full ...">
  Agendar atendimento
</a>
```

### Breakpoints

| Prefixo | Largura |
|---|---|
| (base) | < 640px — mobile |
| `sm:` | ≥ 640px |
| `md:` | ≥ 768px |
| `lg:` | ≥ 1024px |
| `xl:` | ≥ 1280px |

---

## 9. Acessibilidade

- Todas as `<img>` têm atributo `alt`
- Botão hamburguer com `aria-label` e `aria-expanded`
- Accordion do FAQ com `aria-expanded` e `aria-controls`
- Ícone SVG do WhatsApp com `role="img"` e `aria-label`
- Ícones Lucide decorativos recebem `aria-hidden` implícito por serem acompanhados de texto
- Mapa com `title` descritivo no iframe

---

## 10. SEO

Configurado em `index.html`:

```html
<title>Nathalia Credidio Studio | Estética e Bem-estar em Sorocaba</title>
<meta name="description" content="..." />
<meta property="og:title" content="Nathalia Credidio Studio" />
<meta property="og:description" content="..." />
<meta property="og:type" content="website" />
```

---

## 11. Considerações Finais

A landing page foi desenvolvida com foco em clareza visual, performance e fidelidade à identidade da marca. Todos os componentes são responsivos e seguem padrões consistentes de animação, tipografia e cor. A arquitetura permite expansão futura (novos serviços, novas seções) sem refatoração estrutural.

---

## 12. Direitos Autorais

Todo o conteúdo visual e textual pertence à marca **Nathalia Credidio Studio**. O código-fonte é reservado exclusivamente para uso interno do projeto de extensão e não deve ser utilizado comercialmente sem autorização da responsável pela marca.

© Nathalia Credidio Studio — Todos os direitos reservados.
