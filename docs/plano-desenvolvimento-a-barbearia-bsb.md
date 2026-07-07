# Plano de Desenvolvimento — Landing Page "A Barbearia" (Guará/Brasília)

> Documento técnico de execução. Traduz o `escopo-projeto-a-barbearia-bsb.md` (negócio/marketing) em arquitetura de código, design system e fases build-ready para o Claude Code.

---

## 0. Descoberta que revisou o escopo

O Design System da **seção 8 do escopo** (preto quente + **latão** + assinatura "a navalha") foi montado **apenas a partir da logo**, antes de analisar as fotos. A inspeção visual dos ativos reais revelou uma identidade diferente e muito mais forte:

**Espaço real = carvão fosco + linhas de luz LED + painéis de espelho verde esmeralda com os monumentos de Brasília desenhados a giz (Congresso, Ponte JK, Catedral) + poltronas de couro cognac + mármore/travertino + madeira nogueira.**

Não há latão nenhum no espaço. A decisão (confirmada pelo cliente) foi **revisar o design system para refletir o espaço real** — resultado abaixo. A assinatura "a navalha" foi substituída por **"a linha de luz"** (o traço de LED que se desenha e resolve no skyline de Brasília), que é literalmente a identidade arquitetônica do salão e reforça o posicionamento local.

---

## 1. Inventário real de mídia

| Arquivo | Dimensão | Conteúdo | Uso |
|---|---|---|---|
| `barb3.jpg` | 1170×1560 | Corredor de cadeiras com linhas de LED — cinematográfico | **Hero** |
| `barb1.jpg` | 1170×1560 | Bancada + espelhos verdes com skyline de Brasília a giz | Sobre |
| `barb2.jpg` | 1170×1560 | Espelho cápsula, parede ocre, mármore | Sobre / Localização |
| `barb4.jpg` | 1170×1560 | Lounge: poltronas couro, travertino, verde | Galeria ambiente / Experiência |
| `barb5.jpg` | 790×550 (landscape) | Vista ampla | Full-bleed / OG image |
| `corte.jpg` | 1086×1448 | Fade masculino, luz quente, vitrine "AB" | **Galeria de cortes** |
| `corte.mp4` | 720×1280, 22s | Vídeo vertical corte+ambiente | Teaser ~7s mudo (Hero) + versão completa (Experiência) |
| `logobarb.png` | 500×500 RGBA | Tesoura formando "A" | Navbar, favicon, footer, OG |

**Tratamento:** grading quente/grafite unificado; WebP + AVIF responsivos; vídeo em teaser curto (mudo, loop, poster) + versão completa comprimida.

---

## 2. Design System (revisado — do espaço real)

### 2.1 Cores — tokens Tailwind v4 (`@theme` em `src/index.css`)
| Token | Hex | Uso |
|---|---|---|
| `carvao` | `#1A1B1D` | Fundo principal, hero, seções escuras |
| `grafite` | `#2A2C2E` | Cards, superfícies secundárias |
| `verde-cerrado` | `#1E3A30` | **Acento principal** (espelhos) — CTAs, badges, divisores |
| `verde-claro` | `#2F5E4B` | Hover/estados do verde |
| `couro` | `#8A5433` | Acento quente secundário — detalhes, ícones |
| `travertino` | `#E6DCCB` | Fundo claro alternado (respiro visual) |
| `luz` | `#F3ECDD` | Texto sobre escuro + cor da linha de luz |
| `fumaca` | `#8C8C88` | Texto secundário, legendas, divisores |

### 2.2 Tipografia (self-hosted → zero request externo)
- **Display:** Fraunces (500–900) — serifada de alto contraste, ofício/tradição.
- **Corpo:** General Sans (Fontshare) — grotesca contemporânea, evita clichê Inter.
- **Utilitário:** JetBrains Mono — só em preço/duração/labels ("30 min · R$ 70"), remete a comanda.

### 2.3 Elemento de assinatura — "A linha de luz"
Traço luminoso fino que se **desenha** ao carregar (SVG `stroke-dashoffset`), sob o headline do hero e como divisor entre seções. Em pontos-chave resolve no **skyline modernista de Brasília** em stroke fino — extensão direta dos painéis reais do salão. Componentes `<LightLine/>` e `<SkylineDivider/>`. Respeitam `prefers-reduced-motion`.

### 2.4 Layout & motion
Carvão dominante nas seções de impacto, alternando com `travertino`. Fotografia grande com grading. Composição própria por seção. Reveal suave no scroll (Framer Motion, `whileInView`, once). Mobile-first real. Cápsula/pill como shape recorrente.

---

## 3. Arquitetura técnica

**Stack:** Vite + React 18 + TypeScript + Tailwind CSS v4 + Framer Motion · Deploy Vercel.

```
index.html                      meta, OG, JSON-LD LocalBusiness
src/
  main.tsx  App.tsx  index.css  (@theme tokens + @font-face)
  lib/constants.ts              WhatsApp, Trinks, endereço, horário
  data/services.ts              catálogo Trinks (§1.1 do escopo) tipado
  data/faq.ts  data/testimonials.ts
  components/
    ui/Button.tsx  ui/LightLine.tsx
    layout/Navbar.tsx  Footer.tsx  WhatsAppFloat.tsx  SkylineDivider.tsx
    sections/Hero.tsx  TrustBar.tsx  About.tsx  Services.tsx
             Gallery.tsx  ExperienceVideo.tsx  Team.tsx
             Testimonials.tsx  Location.tsx  Faq.tsx  FinalCta.tsx
public/media/  public/fonts/  favicon
```

**Sitemap (escopo §7):** Hero → TrustBar (5,0★) → Sobre → Serviços (combo R$180 âncora + catálogo por categoria) → Galeria → Vídeo → Equipe → Depoimentos → Localização (mapa) → FAQ → CTA final + Footer. `WhatsAppFloat` fixo.

**CTA:** WhatsApp dominante (`verde-cerrado`, `wa.me/5561995774606` com mensagem pré-preenchida); "Agendar Online" (Trinks) sempre secundário/fantasma.

---

## 4. Fases

| Fase | Entrega |
|---|---|
| **0 — Fundação** | Scaffold, Tailwind v4, tokens, fontes, `constants.ts`, `data/services.ts`. `npm run dev` limpo. |
| **1 — Hero + nav** | Navbar, Hero (`barb3` + teaser vídeo), linha de luz, selo 5,0★, CTA WhatsApp, botão flutuante. |
| **2 — Conteúdo** | Sobre, Serviços, Galeria, Vídeo, Equipe, Depoimentos, Localização, FAQ, CTA final, Footer, SkylineDivider. |
| **3 — Motion & polish** | Reveals, microinterações, reduced-motion. |
| **4 — SEO/perf/a11y** | JSON-LD, OG, WebP/AVIF, lazy, foco de teclado, Lighthouse ≥90 mobile. |
| **5 — Deploy** | Vercel, GA4, teste de CTAs. |

---
