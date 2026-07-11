---
name: A Barbearia BSB
description: Landing page de barbearia no Guará II, Brasília — carvão, linhas de luz e skyline a giz, ancorados no espaço físico real
colors:
  carvao: "#1A1B1D"
  grafite: "#2A2C2E"
  verde-cerrado: "#1E3A30"
  verde-claro: "#2F5E4B"
  couro: "#8A5433"
  travertino: "#E6DCCB"
  luz: "#F3ECDD"
  fumaca: "#8C8C88"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.6rem, 6vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.01em"
  body:
    fontFamily: "General Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.7rem"
    fontWeight: 500
    letterSpacing: "0.15em"
rounded:
  sm: "1rem"
  lg: "1.5rem"
  xl: "2.5rem"
  capsule: "999px"
components:
  button-primary:
    backgroundColor: "{colors.verde-cerrado}"
    textColor: "{colors.luz}"
    rounded: "{rounded.capsule}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.verde-claro}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.luz}"
    rounded: "{rounded.capsule}"
    padding: "14px 24px"
---

# Design System: A Barbearia BSB

## 1. Overview

**Creative North Star: "A Linha de Luz"**

O sistema inteiro se organiza em torno de um único gesto físico real: a linha de LED que corre pelas paredes do salão, desenhando-se no espaço assim como se desenha na tela. Tudo o que aparece na página — a paleta, a assinatura animada, os divisores — deriva do que existe fisicamente no salão (fotografado, não inventado), nunca de suposições genéricas sobre "como uma barbearia deveria parecer".

O sistema rejeita explicitamente dois caminhos: o **clichê de barbearia de bairro** (banco de imagem, preto+dourado, zero identidade — exatamente o vácuo que a concorrência local do Guará já ocupa) e o **clichê de design feito por IA** (fundo cream/sand + serifada + terracota, ou preto + acento neon único, hero-metric template). A primeira versão deste design system usava "a navalha" e um acento em latão — decisões tomadas só a partir da logo, antes de ver o espaço. Foram descartadas assim que as fotos reais revelaram carvão + verde-esmeralda + couro cognac como a identidade verdadeira.

**Key Characteristics:**
- Carvão fosco dominante, alternado com travertino claro para respiro — nunca preto do início ao fim
- Verde-cerrado como acento funcional (CTA, badges), nunca decorativo
- Cápsula/pill como forma recorrente, ecoando o formato real dos espelhos do salão
- Tipografia utilitária (JetBrains Mono) só em preço/duração — remete a comanda de barbearia, não a dashboard

## 2. Colors

Paleta extraída das fotos reais do salão (não da logo isolada), quente e mineral — carvão e couro, não preto genérico e dourado clichê.

### Primary
- **Verde Cerrado** (#1E3A30): acento funcional principal — CTA de WhatsApp, badges de prova social, divisores. Vem diretamente dos painéis de espelho verde-esmeralda do salão. Nome dobrado: é tanto a cor quanto o bioma de Brasília.
- **Verde Cerrado Claro** (#2F5E4B): estado de hover do acento principal — nunca um verde diferente, sempre um passo mais claro na mesma família.

### Secondary
- **Couro Cognac** (#8A5433): acento quente secundário — eyebrows, ícones, foco de teclado (`:focus-visible`). Vem das poltronas de couro reais do salão.

### Neutral
- **Carvão Fosco** (#1A1B1D): fundo principal — hero, seções de impacto, footer. A cor dominante da página.
- **Grafite** (#2A2C2E): superfícies secundárias sobre carvão — cards, divisores sutis.
- **Travertino** (#E6DCCB): fundo claro alternado — Sobre, Equipe, FAQ. O respiro entre blocos escuros.
- **Luz** (#F3ECDD): texto sobre fundo escuro, e a própria cor do traço da "linha de luz" animada.
- **Fumaça** (#8C8C88): texto secundário, legendas, divisores finos. Contraste ≥4.5:1 confirmado sobre carvão (~5,1:1).

### Named Rules
**A Regra do Vácuo Local.** Latão, dourado, preto puro (#000) e qualquer paleta "de barbearia genérica" estão banidos — se uma cor não veio de uma foto real do salão, ela não entra no sistema.

## 3. Typography

**Display Font:** Fraunces (com fallback Georgia, serif)
**Body Font:** General Sans (com fallback system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (com fallback ui-monospace, monospace)

**Character:** Serifada de alto contraste (ofício, tradição) contra grotesca contemporânea neutra — nunca a mesma família em dois pesos fingindo ser um par. O itálico do peso 600 é usado pontualmente para uma palavra de ênfase dentro do headline (ex. "o corte que parece *caro*"), nunca no corpo do texto.

### Hierarchy
- **Display** (600–900, `clamp(2.6rem, 6vw, 3.75rem)`, line-height 1.04, letter-spacing -0.01em): headlines de seção (h1/h2). Teto em ~60px no mobile, ~76px no hero desktop — nunca grita.
- **Title** (600, ~1.5rem–2rem): subtítulos de card, nomes de categoria de serviço, nomes da equipe.
- **Body** (400, 1rem–1.05rem, line-height 1.6): parágrafos. Largura de linha sempre contida por `max-w-md`/`max-w-xl` — nunca full-bleed.
- **Label** (500, 0.65rem–0.8rem, letter-spacing 0.15em–0.22em, uppercase): eyebrows, preço/duração ("30 min · R$ 70"), badges de desconto. Sempre em JetBrains Mono — o único lugar onde a fonte mono aparece.

### Named Rules
**A Regra da Comanda.** JetBrains Mono é reservado exclusivamente para dados transacionais (preço, duração, horário, contagem de avaliações). Se o texto não é um número ou label curto, não vai em mono.

## 4. Elevation

O sistema usa **glow ambiente tingido**, nunca sombra cinza/preta genérica. Toda sombra herda a cor do próprio elemento que a projeta — um botão verde-cerrado projeta glow verde, a cápsula de vídeo sobre carvão projeta glow preto profundo. A elevação simula luz de LED refletindo no ambiente, não um objeto sólido bloqueando luz branca.

### Shadow Vocabulary
- **CTA glow** (`box-shadow: 0 8px 30px -8px rgba(30,58,48,0.9)`, hover: `0 12px 40px -10px rgba(47,94,75,0.8)`): botão primário — glow verde-cerrado, cresce e clareia no hover.
- **Card lift** (`box-shadow: 0 15px 40px -20px rgba(26,27,29,0.3)`): cards sobre travertino (equipe, depoimentos) — sombra mineral suave, nunca dura.
- **Capsule deep** (`box-shadow: 0 30px 80px -24px rgba(0,0,0,0.85)`): cápsula de vídeo do hero — a sombra mais profunda do sistema, reserva para o elemento de maior destaque visual.
- **Float button** (`box-shadow: 0 10px 35px -8px rgba(0,0,0,0.7)`): botão flutuante de WhatsApp, sempre visível sobre qualquer fundo.

### Named Rules
**A Regra do Glow Tingido.** Nenhuma sombra usa preto ou cinza puro. Toda sombra é `rgba()` derivada da própria cor do elemento — se o componente é verde, a sombra é verde; se é neutro sobre claro, a sombra é o próprio carvão em baixa opacidade.

## 5. Components

Refinado e contido, com calor humano — cantos generosos, movimento sutil, mas nunca frio. O couro cognac e a luz quente impedem que o sistema vire clínico ou corporativo.

### Buttons
- **Shape:** cápsula total (`border-radius: 999px`) — nunca cantos quadrados ou levemente arredondados; ou tudo pílula, ou nada.
- **Primary:** fundo verde-cerrado, texto luz, padding `14px 24px`, glow tingido (ver Elevation). Reservado para WhatsApp — o CTA que a página inteira empurra.
- **Ghost:** borda `fumaca/40`, texto `luz/90`, fundo transparente. Reservado para Trinks — sempre visualmente secundário, nunca disputando peso com o primário.
- **Hover / Focus:** primary sobe 2px (`-translate-y-0.5`) e clareia para verde-claro; ghost troca a borda para couro. Foco de teclado sempre com outline couro 2px, offset 3px — nunca suprimido.

### Cards / Containers
- **Corner Style:** `1.5rem`–`2.5rem` (grande, nunca `4px`/`8px` genérico de admin).
- **Background:** grafite sobre carvão; `luz/60` sobre travertino.
- **Shadow Strategy:** ver Elevation — card lift para conteúdo sobre travertino, sem sombra (bordas finas `luz/8`) para conteúdo sobre carvão.
- **Border:** `border-luz/8` a `border-luz/12` — hairline quase invisível, nunca uma borda opaca de 1px cinza.
- **Internal Padding:** generoso, `p-6` a `p-10` no card âncora de serviço.

### Navigation
- Fundo transparente no topo, `bg-carvao/85` + `backdrop-blur-md` após scroll — nunca opaco desde o início.
- Links em `luz/70`, hover para `luz` sólido. Logo + wordmark em Fraunces à esquerda, CTA cápsula verde-cerrado à direita.
- Mobile: links de navegação colapsam (`hidden md:flex`), só a logo e o CTA de WhatsApp permanecem.

### A Linha de Luz (signature component)
Traço SVG fino (`stroke-width: 1.5`, gradiente `luz → verde-claro`) que se desenha via `pathLength` ao entrar em viewport — nunca instantâneo, sempre `duration: 1.1s` com easing `[0.22, 1, 0.36, 1]`. Em pontos-chave (divisores de seção), o mesmo traço se resolve em um skyline modernista de Brasília (Congresso, Ponte JK, Catedral) em stroke fino — extensão direta do line-art a giz dos espelhos reais do salão.

### Cápsula de Mídia (signature component)
Vídeo vertical (proporção nativa 9:16, nunca forçado a 16:9) emoldurado em `border-radius: 999px` no hero, ecoando o formato oval dos espelhos reais. Fora do hero (seção Experiência), a mesma lógica de "nunca forçar o recorte" se aplica com um retângulo `aspect-[9/16]` de largura contida (~380px) em vez da cápsula total — o vídeo aparece inteiro, do jeito que foi gravado.

## 6. Do's and Don'ts

### Do:
- **Do** usar verde-cerrado (#1E3A30) como o único acento funcional para CTAs e prova social — a cor deve significar "ação", não decoração.
- **Do** manter toda sombra como glow tingido na cor do próprio elemento (Regra do Glow Tingido).
- **Do** respeitar a proporção nativa de vídeos verticais (9:16) — nunca forçar `aspect-video` sobre conteúdo gravado em retrato.
- **Do** reservar JetBrains Mono para preço/duração/labels (Regra da Comanda).
- **Do** manter `prefers-reduced-motion` respeitado globalmente via `MotionConfig` — nunca checar isso manualmente por componente (variantes devem viver em escopo de módulo, não recriadas a cada render).
- **Do** ancorar toda decisão de cor/textura numa foto real do salão antes de generalizar.

### Don't:
- **Don't** usar latão, dourado ou preto puro (#000) — decisões descartadas da primeira versão do design system, feita só a partir da logo antes de ver o espaço real.
- **Don't** usar fundo cream/sand + serifada + acento terracota, nem preto + acento neon único — clichê de design feito por IA (anti-referência de PRODUCT.md).
- **Don't** replicar o "site raso, genérico, sem identidade" da concorrência local do Guará — banco de imagem, preto+dourado, zero identidade própria.
- **Don't** usar `border-left`/`border-right` colorido como accent em cards ou listas — nunca faz parte deste sistema.
- **Don't** usar eyebrow em letras minúsculas tracked acima de toda seção como scaffold padrão — usar com moderação, não como reflexo.
- **Don't** usar cantos quadrados em botões — ou cápsula total, ou nada.
