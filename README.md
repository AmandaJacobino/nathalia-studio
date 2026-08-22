# Nathalia Credidio Studio — Landing Page

## Descrição

Landing page institucional desenvolvida como projeto de extensão universitária para o **Nathalia Credidio Studio**, estúdio de beleza especializado em tratamentos faciais, corporais e bem-estar localizado em Sorocaba/SP.

A página apresenta os serviços oferecidos, o espaço físico, a trajetória da fundadora e facilita o primeiro contato de clientes via WhatsApp. O foco da comunicação está na marca do estúdio, pensada para crescimento futuro do negócio.

## Objetivos

- Criar presença digital elegante e eficaz para o estúdio
- Apresentar serviços e ambiente com design que reflita a identidade da marca
- Facilitar o agendamento e o contato com clientes
- Garantir boa experiência em mobile e desktop

## Tecnologias

| Ferramenta | Versão | Uso |
|---|---|---|
| React | 19 | Interface e componentes |
| TypeScript | 5 | Tipagem estática |
| Vite | 6 | Build e dev server |
| Tailwind CSS | 3 | Estilização utilitária |
| Lucide React | — | Ícones consistentes e acessíveis |

## Estrutura do Projeto

```
src/
├── assets/
│   └── imagens/          # Fotos do estúdio, logo e elementos visuais
├── components/
│   ├── Header/           # Navbar fixa com hide-on-scroll e menu mobile
│   ├── Hero/             # Carrossel full-bleed com auto-play e animações
│   ├── About/            # Seção sobre a Nathalia e o espaço
│   ├── Services/         # Carrossel de serviços com ícones Lucide
│   ├── Testimonials/     # Depoimentos com fundo gradiente tiffany
│   ├── FAQ/              # Perguntas frequentes com accordion animado
│   └── Footer/           # Contato, mapa e informações do estúdio
├── hooks/
│   └── useInView.ts      # IntersectionObserver para scroll-reveal
├── App.tsx               # Composição principal
├── index.css             # Animações globais e barra de rolagem customizada
└── main.tsx              # Ponto de entrada
```

## Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/AmandaJacobino/nathalia-studio

# Acesse a pasta
cd nathalia-studio

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

## Licença

Este projeto foi desenvolvido como parte de um projeto de extensão universitária e é de **uso exclusivo da empresa Nathalia Credidio Studio**.

Todo o conteúdo (código, imagens, textos e identidade visual) é protegido por direitos autorais e **não pode ser copiado, distribuído ou reutilizado**, total ou parcialmente, sem autorização prévia.

Este repositório está disponível apenas para fins acadêmicos e demonstração de habilidades de desenvolvimento.

© Nathalia Credidio Studio — Todos os direitos reservados.
