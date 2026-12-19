# Fase 0 — Direção de design

## Conceito: "Editorial jurídico"

O site se inspira em uma **publicação impressa de alto padrão**, como um livro de capa dura ou uma revista de arquitetura, e não em um site de startup. Os princípios:

- **Tipografia como protagonista.** Títulos serifados grandes, com espaçamento generoso e itálico usado com parcimônia para dar ênfase.
- **Fios dourados finos (1 px)** no lugar de sombras e caixas pesadas: separadores, molduras de foto, numeração de seções ("01 — Áreas de atuação").
- **Grid assimétrico de 12 colunas.** O texto ocupa 5–6 colunas e o respiro ocupa o resto. Nada de três cards iguais centralizados em toda seção.
- **Alternância de superfícies:** marfim (claro), areia (neutro) e azul-marinho (seções de ênfase e rodapé). A alternância marca o ritmo da página.
- **Detalhe-assinatura:** o monograma em moldura com cantos dourados, repetido no favicon, no rodapé e no placeholder de foto.

O que evitar, porque deixa o site com cara de template: gradientes coloridos, ícones grandes dentro de círculos, imagens genéricas de balança e martelo, "glassmorphism", sombras fortes, cantos muito arredondados e emojis.

## Paleta (contraste verificado, WCAG 2.x)

| Token | Hex | Uso |
|---|---|---|
| `--navy-900` | `#0E1A2B` | Fundo de ênfase, rodapé, texto de títulos |
| `--navy-700` | `#1B2B44` | Hover em superfícies escuras, cards escuros |
| `--ivory` | `#FAF7F1` | Fundo principal |
| `--sand` | `#EFE7DA` | Fundo de seções alternadas |
| `--ink` | `#1E2530` | Texto corrido |
| `--muted` | `#5A6372` | Texto secundário, legendas |
| `--gold` | `#B8955A` | **Só decorativo**: fios, ícones, detalhes. Nunca usar como texto sobre fundo claro |
| `--gold-text` | `#8A6A36` | Texto dourado sobre marfim (rótulos, numeração) |
| `--gold-light` | `#D4B98A` | Texto e detalhes dourados sobre o azul-marinho |

Contrastes medidos:

| Combinação | Razão | Resultado |
|---|---|---|
| ink / ivory | 14,4 : 1 | ✅ AAA |
| muted / ivory | 5,7 : 1 | ✅ AA |
| muted / sand | 4,9 : 1 | ✅ AA |
| gold-text / ivory | 4,7 : 1 | ✅ AA |
| gold-text / sand | 4,1 : 1 | ⚠️ Só para texto grande (≥ 24 px) |
| gold / ivory | 2,6 : 1 | ❌ Proibido para texto (só decoração) |
| ivory / navy-900 | 16,4 : 1 | ✅ AAA |
| gold-light / navy-900 | 9,2 : 1 | ✅ AAA |
| navy-900 / gold (botão dourado) | 6,2 : 1 | ✅ AA |

## Tipografia

| Papel | Fonte | Detalhes |
|---|---|---|
| Títulos (display) | **Cormorant Garamond**, pesos 500 e 600, com itálico | Escala fluida com `clamp()`: H1 de 44 a 84 px; tracking levemente negativo nos tamanhos grandes |
| Texto e interface | **Manrope**, pesos 400, 500 e 600 | 17–18 px no corpo, entrelinha 1,65, linha de no máximo ~68 caracteres |
| Rótulos e numeração | Manrope 600, caixa-alta, espaçamento de +0,14 em | 12–13 px, por exemplo "01 — SOBRE" |

Escala de tamanhos (razão 1,25): 13 · 15 · 17 · 21 · 27 · 34 · 42 · 53 · 66 · 84.

## Espaçamento e forma

- Base de 4 px. Tokens: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 e 160.
- Seções com padding vertical de `clamp(80px, 12vw, 160px)`.
- Raio de borda pequeno (2–4 px). A estética é de papel, não de aplicativo.
- Largura máxima de 1240 px no conteúdo e de 680 px nos blocos de leitura.

## Movimento

| Elemento | Comportamento |
|---|---|
| Entrada de seções | fade + translateY(16 px), 600 ms, `cubic-bezier(.2,.7,.2,1)`, com atraso escalonado de 80 ms entre itens |
| Fios dourados | "desenham-se" com scaleX de 0 a 1 ao entrar na tela |
| Hover em cards | o fio superior cresce e o ícone muda para dourado em 250 ms (sem "pular" o card) |
| Botões | preenchimento desliza da esquerda, 300 ms |
| Troca de página | View Transitions com cross-fade de 250 ms |
| Header | fica compacto e ganha fundo sólido após 80 px de rolagem |
| `prefers-reduced-motion` | todas as animações viram aparição instantânea |

## Componentes-base (serão construídos na Fase 2)

Button (primário navy, secundário com contorno, variante dourada para fundo escuro) · Link com sublinhado animado · SectionLabel ("01 — Título") · SectionTitle · Card de área · Card de serviço · Moldura de foto com cantos dourados · Divider · Icon · Badge "FICTÍCIO" (visível só em desenvolvimento) · Campo de formulário com estados (padrão, foco, erro e sucesso).

## Regras de publicidade (Provimento 205/2021 do CFOAB) aplicadas ao design e ao texto

- Linguagem **informativa e sóbria**. Os botões dizem "Agendar atendimento", "Conhecer as áreas" e "Enviar mensagem", nunca "Ganhe sua causa" ou "Fale agora e resolva".
- Sem promessa de resultado, sem depoimentos, sem estatísticas de êxito, sem preços e sem comparação com outros profissionais.
- Sem urgência artificial ("vagas limitadas", contadores regressivos).
- Nome e número da OAB sempre visíveis, no Hero e no rodapé.
- O WhatsApp é um canal de contato, não um "funil": o botão flutuante é discreto, sem pulsar e sem pop-up automático.

---

## Atualização da Fase 1: referência visual "palco" (adotada)

A referência enviada (landing de tela cheia com arcos finos) passa a guiar **o hero e a linguagem de todas as páginas**. Abaixo, o que foi adotado e o que foi adaptado.

| Elemento da referência | No site da advogada |
|---|---|
| Palco de tela cheia, artboard 1280×800, escala cover `--sc` + escala contain `--u` | Igual (`HeroStage.astro`) |
| Fundo `#3a5462` | Igual: token `--slate` (combina com o azul-marinho) |
| 12 arcos finos, branco a 50% | **Paths idênticos** (`rings-paths.ts`), em marfim a 50% |
| Painéis e botões pretos | Azul-marinho quase preto `--navy-950` |
| Título em Inter ("PARALLAX") | Nome da advogada em **Cormorant Garamond** |
| Textos de canto em mono caixa-alta | Igual, em **Roboto Mono** self-hosted (rótulo `.label` em todo o site) |
| Curvas e coreografia de entrada (arcos, subida de linhas, painéis abrindo) | Mesmas curvas nos tokens `--ease-*`; coreografia completa na Fase 4 |
| Foto do CloudFront | **Não usada.** Mostra uma pessoa real que não é a advogada, o que induziria a erro (Provimento 205/2021) e tem direitos de terceiros. Fica um espaço reservado até a foto real |
| Textos de agência ("We make impacts") | Textos sóbrios: OAB, frase institucional, modalidades e cidade |

### Como a linguagem se estende às páginas internas
- **Topo de cada página interna:** "mini-palco" em `--slate` com 40–55 vh, arcos parciais e título serifado centralizado.
- **Rótulos mono** ("02 — SOBRE") abrindo cada seção; **textos de canto** em blocos de informação (horários, OAB, cidade).
- **Botões-painel** retangulares (sem arredondamento) em todo o site, com inversão de cor no hover.
- **Entradas:** linhas sobem por máscara, painéis abrem por `clip-path` e fios se desenham. Tudo desligado com `prefers-reduced-motion`.

## Capa da Home — foto de fundo (substitui o palco central)

- Inspirada em capas editoriais de escritórios: retrato da advogada no escritório em tela cheia (ela à esquerda); nome em serifa monumental na base, por cima da foto; à direita, sobre a parede escura, rótulo da OAB, texto curto e chamada em pílula; rodapé em mono com modalidade, cidade e hora marcada. Véus escuros no topo, na base e à direita garantem a leitura.
- O header fica **transparente** enquanto está no topo da Home (`headerTransparente` no BaseLayout) e volta ao painel navy ao rolar; o botão "Agendar" vira pílula nesse estado.
- No celular a foto sobe ~11% (o cabelo passa sob o header transparente) para o texto ficar sobre o blazer, nunca sobre o rosto.
- Movimento (só sem `prefers-reduced-motion`): a foto assenta com um zoom leve para trás, o nome sobe por máscara, textos entram em sequência; ao rolar, a foto desce mais devagar (CSS scroll-driven, onde houver suporte).
- A capa usa entrada própria no carregamento, não o `data-reveal` (o observador ignora a faixa inferior da tela).
- Foto: `src/assets/retrato-capa.jpg` (1449×1086, gerada em AVIF/WebP/JPG de 640 a 1449 px). Componente: `src/components/sections/HeroFoto.astro`.
