// Bloqueia o build de produção enquanto houver conteúdo fictício.
// Ativado por PRODUCTION_STRICT=1 (script `npm run build:prod`).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const CONTENT_DIR = 'src/content';
const MARK = /\b(?:F|ficticio)\(/g;

export function placeholderGuard() {
  return {
    name: 'placeholder-guard',
    hooks: {
      'astro:build:start': ({ logger }) => {
        const hits = [];
        for (const file of readdirSync(CONTENT_DIR)) {
          const text = readFileSync(join(CONTENT_DIR, file), 'utf8');
          const count = (text.match(MARK) || []).length;
          if (count) hits.push(`${file}: ${count}`);
        }
        if (!hits.length) return logger.info('Nenhum conteúdo fictício encontrado.');
        const msg = `Conteúdo fictício restante (${hits.join(' · ')}).`;
        if (process.env.PRODUCTION_STRICT === '1') {
          throw new Error(`${msg} Substitua os dados reais antes de publicar.`);
        }
        logger.warn(`${msg} Permitido fora do build de produção.`);
      },
    },
  };
}
