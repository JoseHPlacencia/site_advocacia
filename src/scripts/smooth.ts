/**
 * Rolagem suave — mesma configuração do studio-kiln.com (Lenis, lerp 0.1, wheelMultiplier 0.7).
 * Só suaviza roda/trackpad; no toque o celular mantém a rolagem nativa (como na referência).
 * Desligada para quem pede menos movimento.
 */
import Lenis from 'lenis';

declare global { interface Window { __lenis?: Lenis } }

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 0.7,
    smoothWheel: true,
    syncTouch: false,
    gestureOrientation: 'vertical',
    anchors: true,
    autoRaf: true,
    // menus, mapas e caixas com rolagem própria rolam do jeito nativo
    prevent: (node) => node.nodeName === 'DIALOG' || node.nodeName === 'IFRAME' || node.hasAttribute?.('data-lenis-prevent'),
  });
  window.__lenis = lenis;
}
