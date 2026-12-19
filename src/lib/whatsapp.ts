import { site } from '@/content/site';

/** Link wa.me com mensagem pré-preenchida. */
export function whatsappUrl(mensagem = site.contato.whatsappMensagem): string {
  return `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
