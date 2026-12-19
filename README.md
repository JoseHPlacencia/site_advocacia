# Site institucional — Advocacia

Astro 7 + TypeScript · site estático · conteúdo separado do código.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor local em http://localhost:4321 |
| `npm run build` | Checa tipos e gera `dist/` (avisa se houver dado fictício) |
| `npm run build:prod` | Build de publicação: **falha** enquanto houver dado fictício |
| `npm run preview` | Serve o `dist/` localmente |

## Onde editar o conteúdo

Tudo em `src/content/`:
- `site.ts`: nome, OAB, contatos, endereço, redes, SEO
- `sobre.ts`: biografia, formação, experiência, filosofia
- `areas.ts`: áreas de atuação (`ativo: true` para exibir)
- `servicos.ts`: serviços (`ativo: true` para exibir)

Valores envoltos em `F( … )` são **fictícios**. Para publicar um dado real, troque o valor e remova o `F( )`.
O schema (`schema.ts`) valida tudo no build: campo faltando ou WhatsApp em formato errado interrompem o build.

## Documentação do projeto

`docs/00`–`03`: decisões técnicas, dados fictícios, checklist para a advogada e direção de design.

## Formulário de contato (Fase 8)

- Rota serverless: `src/server/api-contato.ts`, registrada em `/api/contato` só no destino Vercel (adaptador `@astrojs/vercel`).
- Regras de validação compartilhadas entre navegador e servidor: `src/lib/contato.ts`.
- Antispam: honeypot, tempo mínimo de 3 s, limite de 8 envios por IP a cada 10 min e Cloudflare Turnstile (quando configurado).
- Nenhum dado é armazenado: a mensagem vai por e-mail (Resend), com `reply_to` para quem escreveu.
- Funciona sem JavaScript (POST comum com redirecionamento para `/contato#envio-ok`).
- Sem `RESEND_API_KEY`, o envio é **simulado** em desenvolvimento (aparece no terminal). Em produção, sem a chave, o formulário mostra erro e indica o WhatsApp — nunca finge que enviou.
- O mapa do Google só carrega depois do clique do visitante.

## Publicação no GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` publica o site a cada push na `main`.

1. No GitHub: **Settings → Pages → Source: GitHub Actions** (uma vez só).
2. Formulário: crie um formulário no [Formspree](https://formspree.io) e cadastre a URL dele em
   **Settings → Secrets and variables → Actions → Variables** como `PUBLIC_FORM_ENDPOINT`.
   Sem ela o site funciona, mas o formulário pede para usar o WhatsApp ou o e-mail.
3. Endereço: `https://josehplacencia.github.io/site_advocacia`. Com domínio próprio, cadastre também
   `PUBLIC_SITE_URL` (ex.: `https://www.seudominio.adv.br`) e `BASE_PATH` = `/`.

Testar localmente como no Pages:

```bash
npm run build:pages && npm run preview:pages
```

Abra `http://localhost:4321/site_advocacia/`. Todos os links internos passam por `url()` (`src/lib/url.ts`) para respeitar o subcaminho.

No Pages o formulário é enviado ao Formspree: a Política de Privacidade (Fase 9) precisa citá-lo como operador dos dados.
