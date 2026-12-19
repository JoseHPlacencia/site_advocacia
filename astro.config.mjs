// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { placeholderGuard } from './integrations/placeholder-guard.mjs';

/**
 * Dois destinos de publicação:
 *  - DEPLOY_TARGET=github-pages → site 100% estático, servido em um subcaminho (BASE_PATH);
 *    o formulário envia para um serviço externo (PUBLIC_FORM_ENDPOINT, ex.: Formspree).
 *  - padrão (vercel) → estático + a rota serverless /api/contato (Resend).
 */
const target = process.env.DEPLOY_TARGET === 'github-pages' ? 'github-pages' : 'vercel';
const isPages = target === 'github-pages';

const site = process.env.PUBLIC_SITE_URL || (isPages ? 'https://josehplacencia.github.io' : 'https://www.exemplo.adv.br');
// Com domínio próprio no Pages, defina BASE_PATH=/.
const base = process.env.BASE_PATH || (isPages ? '/site_advocacia' : '/');

/** Registra a rota do formulário apenas quando há servidor (Vercel). */
const contactRoute = () => ({
  name: 'contact-route',
  hooks: {
    /** @param {{ injectRoute: (r: { pattern: string; entrypoint: string; prerender?: boolean }) => void }} p */
    'astro:config:setup': ({ injectRoute }) => {
      injectRoute({ pattern: '/api/contato', entrypoint: './src/server/api-contato.ts', prerender: false });
    },
  },
});

export default defineConfig({
  site,
  base: base || '/',
  ...(isPages ? {} : { adapter: vercel() }),
  trailingSlash: 'never',
  build: { format: 'file' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: { define: { 'import.meta.env.PUBLIC_DEPLOY_TARGET': JSON.stringify(target) } },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/guia-de-estilo') }),
    placeholderGuard(),
    ...(isPages ? [] : [contactRoute()]),
  ],
});
