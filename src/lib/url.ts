/**
 * Prefixa caminhos internos com o caminho base do site
 * (ex.: "/contato" → "/site_advocacia/contato" no GitHub Pages; inalterado na Vercel).
 * Âncoras (#), links externos, mailto: e tel: passam direto.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  if (path === '/') return BASE ? `${BASE}/` : '/';
  return `${BASE}${path}`;
}

/** Remove o caminho base e a extensão .html de um pathname, para comparar com rotas como "/sobre". */
export function rota(pathname: string): string {
  let p = pathname;
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length);
  return p.replace(/\.html$/, '').replace(/\/$/, '') || '/';
}
