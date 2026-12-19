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
