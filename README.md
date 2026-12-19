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

- Rota serverless: `src/pages/api/contato.ts` (única parte não estática do site; adaptador `@astrojs/vercel`).
- Regras de validação compartilhadas entre navegador e servidor: `src/lib/contato.ts`.
- Antispam: honeypot, tempo mínimo de 3 s, limite de 8 envios por IP a cada 10 min e Cloudflare Turnstile (quando configurado).
- Nenhum dado é armazenado: a mensagem vai por e-mail (Resend), com `reply_to` para quem escreveu.
- Funciona sem JavaScript (POST comum com redirecionamento para `/contato#envio-ok`).
- Sem `RESEND_API_KEY`, o envio é **simulado** em desenvolvimento (aparece no terminal). Em produção, sem a chave, o formulário mostra erro e indica o WhatsApp — nunca finge que enviou.
- O mapa do Google só carrega depois do clique do visitante.
