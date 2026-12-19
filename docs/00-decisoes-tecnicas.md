# Fase 0 — Decisões técnicas e de arquitetura

> Status: **aprovado para iniciar a Fase 1** · Data: 19/12/2026
> Dados da advogada: **100% fictícios** nesta etapa (ver `01-dados-ficticios.md`).

## 1. Stack

| Camada | Escolha | Por quê |
|---|---|---|
| Framework | **Astro 5 + TypeScript** | Gera HTML estático (rápido, ótimo para SEO), componentes reutilizáveis, zero JS por padrão |
| Estilos | **CSS moderno com design tokens** (custom properties) + CSS Modules por componente | Controle fino do visual premium, sem aparência de template; sem dependência de framework CSS |
| Interatividade | **Vanilla TS** em "ilhas" pequenas (menu mobile, formulário, banner de cookies, animações de entrada) | O site é institucional: não precisa de React no navegador |
| Animações | CSS transitions + `IntersectionObserver` para revelar seções; View Transitions do Astro entre páginas | Suave, leve, e respeita `prefers-reduced-motion` |
| Ícones | **Lucide** (SVG inline, traço fino) | Discretos, consistentes, sem fonte de ícones |
| Fontes | Self-hosted via `@fontsource` (sem chamar Google Fonts) | Performance e LGPD (não envia IP do visitante ao Google) |
| Imagens | `astro:assets` (`<Image>`/`<Picture>`) → AVIF/WebP, lazy, tamanhos responsivos | Otimização automática |
| Validação | **Zod** (mesmo schema no navegador e no servidor) | Regras do formulário em um só lugar |

## 2. Hospedagem e serviços

| Item | Escolha | Observação |
|---|---|---|
| Hospedagem | **Vercel** (plano Hobby/Pro) | HTTPS/SSL automático, deploy por Git, funções serverless para o formulário |
| Envio do formulário | **Endpoint serverless do Astro + Resend** | E-mail chega direto na caixa da advogada; nenhum dado é armazenado em banco |
| Antispam | **Cloudflare Turnstile** + campo honeypot + tempo mínimo de preenchimento + limite por IP | Turnstile não exige "clicar em semáforos" |
| Mapa | Google Maps **embed** carregado só ao clicar ("Ver mapa") | Evita cookies de terceiros antes do consentimento |
| Analytics | **GA4 com Consent Mode v2**, carregado só após aceite no banner | Requisito LGPD |
| Search Console | Verificação por meta tag configurável + `sitemap.xml` automático (`@astrojs/sitemap`) | |
| Domínio | A definir (ex.: `nomedaadvogada.adv.br`) | O domínio `.adv.br` é exclusivo para advogados — recomendado |

Alternativa equivalente: **Netlify** (Netlify Forms dispensa o Resend). A troca afeta apenas a Fase 8 e a Fase 11.

## 3. Princípio central: conteúdo separado do código

Todo texto e dado da advogada mora em **`src/content/`**. Componentes nunca têm texto fixo.

```
src/content/
├── site.ts          # nome, OAB, contatos, redes, horários, endereço, SEO padrão
├── sobre.ts         # biografia, formação, especializações, experiência, filosofia
├── areas.ts         # áreas de atuação  (cada uma com `ativo: boolean`)
├── servicos.ts      # serviços          (cada um com `ativo: boolean`)
└── schema.ts        # tipos/validação (Zod) — o build FALHA se faltar campo obrigatório
```

Regras:
- **`ativo: false`** → a área/serviço não aparece em lugar nenhum (cards, Home, menu, sitemap).
- **`placeholder: true`** → o campo ainda é fictício. Em desenvolvimento, aparece com um selo visual "FICTÍCIO"; no build de produção, o build **é bloqueado** se houver qualquer placeholder restante. Isso garante que nenhum dado inventado vá ao ar como real.
- Campos opcionais (endereço, mapa, redes) → se vazios, a seção correspondente simplesmente não é renderizada.

## 4. Estrutura de pastas

```
/
├── public/                  # favicon, robots.txt, og-image
├── src/
│   ├── assets/              # fotos e imagens (otimizadas no build)
│   ├── components/
│   │   ├── ui/              # Button, Card, SectionTitle, Icon, Badge...
│   │   ├── layout/          # Header, MobileMenu, Footer, WhatsAppFloat, CookieBanner
│   │   └── sections/        # Hero, AreasPreview, Approach, CtaBand, ContactForm...
│   ├── content/             # (ver seção 3)
│   ├── layouts/BaseLayout.astro   # <head>, SEO, header/footer, scripts globais
│   ├── lib/                 # whatsapp.ts, seo.ts, consent.ts, validation.ts
│   ├── pages/
│   │   ├── index.astro               → /
│   │   ├── sobre.astro               → /sobre
│   │   ├── areas-de-atuacao.astro    → /areas-de-atuacao
│   │   ├── servicos.astro            → /servicos
│   │   ├── contato.astro             → /contato
│   │   ├── politica-de-privacidade.astro → /politica-de-privacidade
│   │   ├── 404.astro
│   │   └── api/contato.ts            # endpoint do formulário (serverless)
│   └── styles/              # tokens.css, reset.css, global.css, motion.css
├── docs/                    # estes documentos
└── .env.example             # RESEND_API_KEY, TURNSTILE_*, PUBLIC_GA_ID, CONTACT_TO...
```

## 5. Páginas e URLs

| Página | URL | Observação |
|---|---|---|
| Início | `/` | |
| Sobre mim | `/sobre` | |
| Áreas de atuação | `/areas-de-atuacao` | âncoras por área: `/areas-de-atuacao#direito-de-familia` |
| Serviços | `/servicos` | |
| Contato | `/contato` | |
| Política de Privacidade | `/politica-de-privacidade` | **Página extra obrigatória** (LGPD: formulário + analytics) |
| 404 | — | Página de erro com identidade visual |

## 6. Metas de qualidade (critério de "pronto" do projeto)

- Lighthouse ≥ 95 em Performance, Acessibilidade, Boas práticas e SEO (mobile).
- LCP < 2,0 s em 4G; CLS < 0,05; JS total < 30 KB por página.
- WCAG 2.2 AA: contraste, foco visível, navegação por teclado, `alt` em imagens, alvos de toque ≥ 44 px.
- Breakpoints testados: 360, 390, 768, 1024, 1280, 1440 px.
- Zero placeholders no build de produção.

## 7. Variáveis de ambiente (`.env.example`)

```
PUBLIC_SITE_URL=https://www.exemplo.adv.br
PUBLIC_GA_ID=                 # G-XXXXXXX (vazio = analytics desligado)
PUBLIC_GSC_VERIFICATION=      # meta tag do Search Console
PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
RESEND_API_KEY=
CONTACT_TO_EMAIL=             # e-mail que recebe as mensagens
CONTACT_FROM_EMAIL=           # remetente verificado no Resend
```
