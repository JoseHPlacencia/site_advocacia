/** Adiciona .is-in aos elementos [data-reveal] quando entram na tela. */
const root = document.documentElement;

function init() {
  if (!root.classList.contains('motion')) return;
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  // numera as linhas de cada bloco "rise" para o escalonamento
  els.forEach((el) => el.querySelectorAll<HTMLElement>('.ln > span').forEach((s, i) => s.style.setProperty('--i', String(i))));
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
}

init();
