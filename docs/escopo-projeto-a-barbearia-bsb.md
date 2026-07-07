# Escopo de Projeto — Landing Page "A Barbearia" (Brasília/Guará)

> Documento de referência para desenvolvimento via Claude Code. Cobre negócio, psicologia de marketing, arquitetura de página, design system e plano técnico.

---

## 0. Fontes analisadas

| Fonte | O que consegui extrair |
|---|---|
| Google Maps (dados colados por você + busca cruzada) | Nome, endereço, horário, telefone, nota 5,0 (51 avaliações), reviews de clientes. O link direto do Maps não deu pra abrir (URL longa demais pro fetch), mas os dados batem com o que você colou e com o que apareceu na busca |
| Trinks (agendamento) | Endereço, horário, telefone, formas de pagamento **e agora o catálogo completo de serviços com preços** (você colou o conteúdo — ver seção 1.1) |
| Instagram (@abarbeariabsb) | Bloqueado por robots.txt do Instagram — não consegui acessar o conteúdo diretamente |
| logobarb.png | Analisado visualmente |
| Fotos "barb", "corte" e vídeo | Vivem no diretório do projeto onde o Claude Code vai rodar — não preciso delas aqui, só do contexto (já registrado na seção 10) |

---

## 1. Sobre o negócio (dados reais)

- **Nome:** A Barbearia Brasília (A Barbearia BSB)
- **Endereço:** QE 30, Loja 05, Guará II, Brasília - DF, 71065-180 (referência: ao lado do Bio Mundo)
- **Horário:** Seg–Sex 09h–19h · Sáb 09h–18h · Dom fechado
- **WhatsApp oficial (confirmado):** +55 61 99577-4606
- **Avaliação:** 5,0★ com 51 avaliações no Google — número forte, isso é ativo de prova social e vai ancorar a página
- **Padrão de elogios nas avaliações** (temas recorrentes, parafraseados): atendimento e recepção atenciosos (nome "Thiago" aparece ligado à recepção), habilidade técnica do barbeiro "Davi/David" no corte, ambiente "confortável e lindíssimo", cuidado com detalhes, cortesias (água, café, e até um agrado inesperado tipo energético)
- **Equipe identificada:** ao menos um barbeiro chamado Davi/David com menções fortes de qualidade técnica, e alguém (Thiago) associado à recepção/experiência do cliente

### 1.1 Catálogo de serviços (dados reais do Trinks)

**Cabelo**
| Serviço | Duração | Preço |
|---|---|---|
| Corte Masculino (tesoura) | 30min | R$ 70,00 |
| Cabelo Infantil | 30min | R$ 80,00 |
| Hidratação | 30min | R$ 70,00 |
| Pezinho | 10min | R$ 30,00 |
| Relaxamento Capilar | 20min | R$ 60,00 |
| Selagem Capilar | 45min | a partir de R$ 140,00 |
| Platinado/Luzes | 3h | a partir de R$ 220,00 |

**Barba e Bigode**
| Serviço | Duração | Preço |
|---|---|---|
| Barba Comum | 30min | R$ 50,00 |
| Barboterapia | 40min | R$ 70,00 |
| Barboterapia + Pezinho | 45min | R$ 100,00 |
| Barba + Pezinho + Sobrancelha | 45min | R$ 100,00 *(economia de R$ 20 vs. avulso)* |
| Barboterapia + Pezinho + Sobrancelha | 50min | R$ 120,00 *(economia de R$ 20 vs. avulso)* |

**Combos**
| Serviço | Duração | Preço |
|---|---|---|
| Cabelo + Barba Comum | 50min | R$ 120,00 |
| Cabelo + Barboterapia | 1h | R$ 140,00 |
| Cabelo, Barba e Sobrancelhas | 1h | R$ 160,00 |
| Cabelo, Barboterapia e Sobrancelhas | 1h10min | R$ 180,00 |
| Corte Pai e Filho (Infantil) | 1h | R$ 140,00 |

**Estética Facial e Sobrancelha**
| Serviço | Duração | Preço |
|---|---|---|
| Limpeza de Pele | 30min | R$ 70,00 |
| Sobrancelha (corte e design) | 10min | R$ 40,00 |

**Leitura para a página (ancoragem real, não inventada):**
Só dois combos têm desconto explícito embutido no próprio Trinks — **Barba + Pezinho + Sobrancelha (R$100)** e **Barboterapia + Pezinho + Sobrancelha (R$120)**, ambos com economia real de R$20 frente ao preço avulso somado. Esses dois merecem o selo "economize R$20" na página — é verdade, não é escassez forjada. Os demais combos (Cabelo + Barba, Cabelo+Barboterapia+Sobrancelha etc.) custam exatamente a soma dos avulsos, então o argumento certo pra eles não é "preço menor", e sim **conveniência** ("resolve tudo num horário só") — é a leitura honesta dos dados, evita prometer economia que não existe.

Para a seção de Serviços da página: destacar **"Cabelo, Barboterapia e Sobrancelhas" (R$180)** como o combo mais completo no topo (ancoragem — ele define o teto de valor percebido antes do visitante ver o corte avulso a R$70), com o catálogo completo abaixo dividido pelas mesmas categorias do Trinks.

---

## 2. Contexto de mercado (Guará/Brasília)

Pesquisei concorrência direta na região (De Grosso, Vostro Barbieri, Barbearia Marçal, Franco's Barber Shop, entre outras). Achados relevantes para posicionamento:

- Ticket médio de barbearia no DF gira em torno de **R$ 50** para serviços básicos, podendo passar de R$ 100–150 em combos/spa
- Praticamente toda a concorrência local se vende por "preço justo" e "atendimento diferenciado" — são frases genéricas, o mercado é uma comoditização de discurso
- **Oportunidade de posicionamento:** nenhum concorrente do Guará parece ter uma presença digital com nível "premium" (site raso, perfis genéricos, sem identidade visual forte). Isso abre espaço para "A Barbearia" ocupar o território de barbearia de padrão elevado no bairro só com a qualidade da apresentação digital

## 3. Objetivo do projeto & métricas de sucesso

**Objetivo primário:** converter tráfego (Instagram bio, Google, indicação) em agendamento — via WhatsApp e/ou Trinks.

**KPIs sugeridos para acompanhar depois do lançamento** (ver seção de Analytics):
- Taxa de clique no CTA principal (WhatsApp/Agendar)
- Scroll depth até a seção de serviços e depoimentos
- Tempo até o primeiro clique em CTA (quanto menor, melhor — página está comunicando rápido)
- Origem de tráfego que mais converte (Instagram vs. Google vs. direto)

## 4. Público-alvo

**Persona primária — "Cliente recorrente de bairro premium"**
Homem, 25–45 anos, mora ou trabalha perto do Guará, já valoriza cuidado pessoal, decide rápido pelo celular, geralmente chega via Instagram ou indicação. Não quer pesquisar muito — quer confiança visual imediata e um WhatsApp para resolver em 30 segundos.

**Persona secundária — "Primeira vez, decidindo entre 3 opções"**
Viu a barbearia no Google Maps junto de mais 2-3 concorrentes, está comparando notas e fotos. Decide por quem parece mais profissional e tem prova social mais forte.

Isso já direciona uma decisão importante de copy e estrutura: **a página precisa ganhar a decisão em segundos, não em parágrafos.**

## 5. Posicionamento & proposta de valor

Com base no que existe (nota 5,0, elogios de atendimento humano, ambiente bonito) e no vácuo competitivo local, a proposta de valor sugerida é:

> **Não é só corte. É um ritual de cuidado, num ambiente que parece caro porque é bem cuidado — perto de você, no Guará.**

Pilares de mensagem (para variar ao longo da página sem repetir a mesma frase):
1. **Técnica** — corte com precisão, referência no bairro (prova: nota 5,0)
2. **Experiência** — recepção, cortesias, ambiente (prova: relatos reais)
3. **Conveniência** — perto, fácil de agendar, resposta rápida no WhatsApp

---

## 6. Psicologia de marketing aplicada

Mapeamento direto de princípios comportamentais para elementos concretos da página (evitando manipulação — tudo aqui é reforço de algo real que o negócio já entrega):

| Princípio | Onde aplicar | Como |
|---|---|---|
| **Prova social (bandwagon)** | Logo abaixo do hero | Selo "5,0★ · 51 avaliações no Google" visível sem precisar rolar |
| **Autoridade** | Seção equipe | Nome + especialidade do barbeiro, não anônimo — "Davi, especialista em degradê" gera mais confiança que "nossa equipe" |
| **Efeito de exposição/familiaridade (Liking)** | Seção sobre + fotos do time | Rostos reais, ambiente real, não banco de imagem — pessoas confiam em quem reconhecem |
| **Redução de fricção (Hick's Law / Ativação)** | CTA | WhatsApp como botão dominante em todo lugar; "Agendar Online" (Trinks) sempre em segundo plano visual — dois canais, mas nunca dois CTAs disputando a mesma atenção |
| **BJ Fogg (Motivação × Facilidade × Gatilho)** | Botão flutuante de WhatsApp | Sempre visível, sempre a um toque — motivação alta (já quer cortar o cabelo) + facilidade máxima |
| **Ancoragem** | Cards de serviço | Combo completo "Cabelo, Barboterapia e Sobrancelhas" (R$180) aparece primeiro — define o teto de valor antes do visitante ver o corte avulso a R$70 |
| **Efeito contraste / peak-end** | Seção "experiência" | Descrever o "antes" (dia corrido, sem tempo) vs. o "depois" (saiu renovado) — não é preciso ser óbvio, mas a estrutura textual pode sugerir essa virada |
| **Aversão à perda** | Microcopy de agendamento | "Horários limitados por dia" em vez de "agende quando quiser" (só usar se for verdade — nunca escassez falsa) |
| **Regret aversion / redução de risco** | FAQ | Responder objeções antes que aconteçam: "e se eu não gostar do resultado?", "atende sem hora marcada?", "aceita cartão?" |
| **Efeito Zeigarnik** | Vídeo autoplay mudo em loop no hero | Movimento incompleto (loop curto) prende o olhar mais que imagem estática — sem exagerar |

---

## 7. Arquitetura da página (sitemap com função psicológica de cada bloco)

Ordem pensada como um funil AIDA compacto — cada seção tem um trabalho específico, nada é decorativo:

1. **Hero** — Atenção. Headline de posicionamento + vídeo/foto em loop do ambiente real + CTA único + selo de nota (5,0★) já visível
2. **Barra de confiança** — reforço imediato de prova social (nota, anos de bairro, se aplicável nº de clientes atendidos)
3. **Sobre / Diferencial** — Interesse. 2-3 frases curtas + foto do ambiente, sem parágrafo longo
4. **Serviços** — combo "Cabelo, Barboterapia e Sobrancelhas" (R$180) em destaque no topo como âncora, catálogo completo abaixo por categoria (Cabelo / Barba e Bigode / Combos / Estética Facial), CTA por card
5. **Galeria de cortes** — Desejo. Grid/scroll horizontal com fotos reais de "corte", estilo lookbook
6. **Vídeo da experiência** — bloco dedicado, com o vídeo completo (o teaser já apareceu no hero)
7. **Equipe** — Autoridade + Afinidade. Foto + nome + especialidade de cada barbeiro
8. **Depoimentos** — Prova social qualificada, 3-4 avaliações reais (com autorização do dono para usar nome/foto)
9. **Localização** — remove fricção. Mapa embutido, endereço, referência (ao lado do Bio Mundo), horário
10. **FAQ** — Objeções. Pagamento, agendamento vs. encaixe, primeira visita
11. **CTA final + rodapé** — Ação. Repetição do CTA principal, WhatsApp, Instagram, horário, endereço

Botão de WhatsApp **flutuante e fixo** em todas as seções (mobile principalmente).

---

## 8. Design System

### 8.1 Paleta de cores

Extraída e estendida a partir da logo (fundo grafite escuro, traço branco). Em vez de preto puro (frio, genérico), uso um preto quente — e um acento em latão, que remete a navalha, fivela de couro, luz quente de barbearia — sem cair no laranja-terracota que hoje é clichê de design feito por IA.

| Token | Hex | Uso |
|---|---|---|
| `preto-navalha` | `#17181B` | Fundo principal (seções escuras, hero) |
| `grafite` | `#3A3A3A` | Superfícies secundárias, cards sobre fundo escuro (tom da própria logo) |
| `marfim` | `#F4EFE6` | Fundo claro alternado entre seções, texto sobre fundo escuro |
| `latao` | `#AE8A54` | Acento principal — CTA, ícones, linha de assinatura |
| `vinho` | `#6E2A2A` | Acento raro — badges, hover states, nunca em áreas grandes |
| `fumaca` | `#8C8C88` | Texto secundário, legendas, divisores |

### 8.2 Tipografia

| Papel | Fonte | Notas |
|---|---|---|
| Display (headlines) | **Fraunces** (Google Fonts) | Serifada de alto contraste, peso 600–900, transmite ofício/tradição sem parecer datada |
| Corpo | **General Sans** (Fontshare, gratuita) | Grotesca contemporânea, evita o clichê do "Inter" que toda página feita por IA usa |
| Utilitário (preço, duração, labels) | **JetBrains Mono** | Usada só em pequenos detalhes tipo "45 min · R$ 60" — remete a ticket/comanda de barbearia |

### 8.3 Elemento de assinatura

**"A navalha"** — uma linha fina animada, estilo traço de navalha, que se desenha sob o headline do hero ao carregar a página (stroke-dasharray animado) e reaparece como divisor diagonal entre seções, no lugar dos hairlines retos genéricos. É a extensão visual direta do próprio ícone da tesoura formando o "A" da logo — mesma linguagem gráfica, aplicada em movimento.

### 8.4 Princípios de layout & motion

- Fundo escuro dominante nas seções de impacto (hero, vídeo, CTA final), alternando com blocos claros em marfim para respiro visual — não é tudo preto do início ao fim
- Fotografia grande, com leve grading em tom quente/grafite para unificar fotos "barb" e "corte" que vêm de fontes diferentes
- Nada de grid genérico 3-colunas-com-ícone-redondo para tudo — cada seção tem uma composição própria
- Motion com propósito: reveal suave ao rolar, sem exagero de animação (excesso de movimento é um dos maiores tells de "site feito por IA")
- Mobile-first de verdade — a maioria do tráfego real (Instagram bio, WhatsApp) chega pelo celular

---

## 9. Estratégia de conteúdo (diretrizes de copy)

Regra geral: frases curtas, verbo ativo, zero jargão corporativo. Nunca "Bem-vindo à excelência em barbearia" — sempre específico e concreto.

**Exemplos de headline para o hero** (para escolher/testar):
- "Seu corte, sem pressa de fazer rápido"
- "Barbearia de bairro com padrão de barbearia grande"
- "No Guará, o cuidado que parece ter viajado até aqui"

**CTA principal:** "Agendar no WhatsApp" (nunca "Enviar" ou "Saiba mais" — o botão precisa comunicar valor + ação, como reforça o framework de CRO)

**Microcopy do FAQ (exemplos de perguntas a responder):**
- Precisa agendar ou atende por ordem de chegada?
- Quais formas de pagamento vocês aceitam?
- Atende criança?
- Quanto tempo dura um corte + barba?

---

## 10. Ativos de mídia — status e plano

Fotos e vídeo estão no diretório do projeto onde o Claude Code vai rodar (arquivos com prefixo "barb", prefixo "corte", e o vídeo). Não preciso deles aqui neste documento — o plano de uso é este:

| Ativo | Onde usar | Tratamento |
|---|---|---|
| Logo (`logobarb.png`) | Navbar (versão reduzida), favicon, OG image, rodapé | Usar como está — já tem contraste bom em fundo escuro e claro |
| Fotos "barb" (ambiente) | Hero (background/loop), seção "Sobre", seção de localização | Grading leve em tom quente/grafite pra combinar com a paleta do design system |
| Fotos "corte" (cortes de cabelo) | Galeria/portfólio (seção 5 do sitemap) | Mesma curadoria de cor das fotos de ambiente, pra galeria não parecer duas fontes diferentes |
| Vídeo (corte + ambiente + experiência) | (a) teaser de ~6-8s em loop mudo no hero, (b) versão completa numa seção dedicada | Cortar em dois formatos na hora da implementação — vou instruir o Claude Code a localizar e recortar a partir do arquivo original |

Quando for pra fase de implementação, é só apontar o Claude Code pro diretório com esses arquivos que ele já consegue seguir esse plano de curadoria.

---

## 11. Stack técnica & integrações

Alinhado ao seu ambiente de trabalho atual (Claude Code, mesmo padrão dos seus outros projetos):

- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion
- **Deploy:** Vercel (mesmo fluxo do projeto da Giovanna)
- **Agendamento:** dois canais, WhatsApp como CTA primário (`wa.me/5561995774606`, mais rápido pra converter) e "Agendar Online" (link direto pro Trinks) como CTA secundário — cobre tanto quem quer resolver na conversa quanto quem prefere escolher horário sozinho
- **Mapa:** embed do Google Maps (endereço já confirmado)
- **Vídeo:** hospedado como asset otimizado (WebM/MP4 comprimido) ou YouTube não-listado se o arquivo for pesado
- **Formulário de contato:** não recomendo — WhatsApp direto converte mais e reduz fricção (Hick's Law)

## 12. SEO local & performance

- **Google Meu Negócio / Local SEO:** título e meta description otimizados para "barbearia Guará Brasília"
- **Schema.org LocalBusiness (JSON-LD):** endereço, horário, telefone, nota — ajuda o Google a exibir rich snippet
- **Open Graph:** imagem de compartilhamento usando foto do ambiente + logo, pro link ficar bonito quando compartilhado no WhatsApp/Instagram
- **Performance:** imagens em WebP/AVIF, lazy loading abaixo da dobra, vídeo com poster estático antes de carregar, meta de Lighthouse 90+ mobile
- **Analytics:** GA4 +, se for rodar tráfego pago depois, Meta Pixel — para medir os KPIs da seção 3

---

## 13. Plano de desenvolvimento (fases para Claude Code)

1. **Fase 0 — Fundação:** setup do projeto, tokens de design (cores/tipografia) configurados no Tailwind, estrutura de pastas
2. **Fase 1 — Hero + navegação:** primeira impressão, já com o CTA e o elemento de assinatura (navalha)
3. **Fase 2 — Seções de conteúdo:** sobre, serviços, galeria, equipe, depoimentos, localização, FAQ
4. **Fase 3 — Motion e polish:** reveals no scroll, microinterações, botão flutuante de WhatsApp
5. **Fase 4 — SEO, performance e acessibilidade:** schema, meta tags, otimização de imagem/vídeo, teste mobile
6. **Fase 5 — Deploy e analytics:** publicação, GA4, teste final de todos os CTAs e links

---

## 14. Pendências — o que preciso de você antes de fechar o escopo

1. **Autorização para usar nome/foto/depoimento** dos clientes e barbeiros nas avaliações e na seção de equipe
2. **Domínio** que vai usar pro deploy (ou se ainda não tem, sigo com subdomínio Vercel por enquanto)
3. **Nome e especialidade de cada barbeiro** pra seção de equipe (só peguei "Davi/David" e "Thiago" pelas reviews — confirma se são esses mesmos e se tem mais alguém no time)

---

## 15. Próximos passos

Catálogo de serviços, WhatsApp oficial e canais de agendamento (WhatsApp + Trinks) já estão fechados — o escopo tem tudo que precisa pra virar código. O que sobrou (autorização de depoimentos, domínio, nomes da equipe) não trava o início: dá pra começar a Fase 0 e 1 no Claude Code agora e resolver isso em paralelo. Posso te ajudar a montar os prompts/instruções pro Claude Code a partir deste escopo quando quiser seguir.
