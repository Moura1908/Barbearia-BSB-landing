# A Barbearia BSB

Landing page de página única para **A Barbearia**, no Guará II (Brasília). Site de marketing, não um produto — a página existe para converter tráfego (bio do Instagram, Google, indicação) em agendamento via WhatsApp.

**[Ver DESIGN.md](./DESIGN.md)** — sistema de design completo (cor, tipografia, motion, componentes).
**[Ver PRODUCT.md](./PRODUCT.md)** — persona, proposta de valor, princípios de produto.

## Stack

- [Vite](https://vite.dev) + [React 18](https://react.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`, sem PostCSS)
- [Framer Motion](https://motion.dev) para animações e revelações em scroll
- Fontes self-hosted: Fraunces (display), General Sans (corpo), JetBrains Mono (preço/labels)
- Deploy: [Vercel](https://vercel.com)

Sem backend, sem roteador — é uma SPA de uma página só. Os dois CTAs (WhatsApp e Trinks) apontam para fora do site.

## Rodando localmente

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build     # type-check (tsc -b) + build de produção em dist/
npm run preview   # serve o build de produção localmente
```

Requer Node 18+.

## Variáveis de ambiente

Copie `.env.example` para `.env` se quiser habilitar analytics localmente:

```bash
cp .env.example .env
```

| Variável | Obrigatória | Descrição |
|---|---|---|
| `VITE_GA_MEASUREMENT_ID` | Não | ID do GA4 (`G-XXXXXXXXXX`). Sem ela, nenhum script de analytics carrega. |

## Estrutura

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, WhatsAppFloat, SkylineDivider
│   ├── sections/      # Hero, Services, Gallery, Testimonials, Faq...
│   └── ui/            # Button, ícones, WhatsAppToast, LightLine
├── data/              # Catálogo de serviços, equipe, depoimentos, FAQ
├── lib/                # constants (fonte única de verdade), motion, analytics
└── App.tsx             # composição das seções, nesta ordem
```

Conteúdo (`src/data/*.ts`) fica separado da apresentação — para atualizar preço, horário ou equipe, não é preciso mexer em componente.

`src/lib/constants.ts` é a fonte única de verdade para dados do negócio (endereço, horário, WhatsApp, links). Qualquer seção que precisa desses dados importa de lá — nunca hardcoda de novo.

## Design system

O visual deriva de fotos reais do salão (carvão fosco, linhas de LED, espelhos verde-esmeralda, couro cognac), documentado em [DESIGN.md](./DESIGN.md). Tokens de cor/tipografia/raio vivem em `src/index.css` via `@theme` do Tailwind v4.

Regra prática: antes de adicionar uma seção nova, checar o "Do's and Don'ts" do DESIGN.md — o projeto já tomou decisões explícitas contra clichês de barbearia (preto+dourado) e clichês de design feito por IA (fundo cream + serifada + terracota, hero-metric template, eyebrow em toda seção).

## Deploy

Configurado para Vercel (`vercel.json`): build via `npm run build`, headers de cache longo para `/media` e `/fonts`. Conectar o repositório à Vercel é suficiente — sem configuração adicional além da variável de ambiente opcional acima.
