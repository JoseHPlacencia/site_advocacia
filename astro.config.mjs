// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { placeholderGuard } from './integrations/placeholder-guard.mjs';

const site = process.env.PUBLIC_SITE_URL || 'https://www.exemplo.adv.br';

export default defineConfig({
  site,
  // Site estático; só /api/contato roda como função serverless (prerender = false).
  adapter: vercel(),
  trailingSlash: 'never',
  build: { format: 'file' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap({ filter: (page) => !page.includes('/guia-de-estilo') }), placeholderGuard()],
});
