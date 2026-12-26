// Animazioni leggere allo scorrimento.
// Il contenuto è sempre visibile nell'HTML e nel CSS: senza JavaScript, o con "riduci movimento", la pagina resta statica.
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.2,.7,.2,1)';
  const rise = [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }];
  const pop = [{ transform: 'scale(.4) rotate(-12deg)' }, { transform: 'none' }];
  const draw = [{ backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%' }];

  if (!calm.matches && 'IntersectionObserver' in window && Element.prototype.animate) {
    const armed = new Map();
    const seen = new WeakSet();
    const start = (el, delay = 0) => {
      const list = armed.get(el);
      if (!list) return;
      armed.delete(el);
      play.unobserve(el);
      setTimeout(() => list.forEach((a) => a.play()), delay);
    };
    // Parte quando il blocco è entrato davvero nello schermo
    const play = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => start(e.target, i * 80));
    }, { rootMargin: '0px 0px -10% 0px' });
    // Prepara il blocco solo quando sta per comparire dal basso
    const arm = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const el = e.target;
        if (!seen.has(el)) { // prima lettura: ciò che è già sullo schermo resta fermo
          seen.add(el);
          if (e.isIntersecting) arm.unobserve(el);
          continue;
        }
        if (!e.isIntersecting) continue;
        arm.unobserve(el);
        if (e.boundingClientRect.top < innerHeight / 2) continue;
        const make = (node, frames, duration, delay = 0) => {
          const a = node.animate(frames, { duration, delay, easing: ease, fill: 'backwards' });
          a.pause();
          return a;
        };
        const list = [make(el, rise, 700)];
        const n = el.querySelector('.n'), mark = el.matches('.quote') && el.querySelector('mark');
        if (n) list.push(make(n, pop, 600, 200));
        if (mark) list.push(make(mark, draw, 1500, 350));
        armed.set(el, list);
        play.observe(el);
        setTimeout(() => start(el), 1200); // mai lasciare un blocco nascosto
      }
    });
    document.querySelectorAll('.sec-head,.two>*,.facts>div,.card,.quote,.founder>*,.list>li').forEach((el) => arm.observe(el));
  }

  // Il simbolo "sale di livello" al tocco
  const mark = document.querySelector('.hero .mark');
  if (mark) mark.addEventListener('click', () => {
    if (calm.matches || !mark.animate) return;
    [...mark.children].forEach((p, i) => p.animate(
      [{ transform: 'none' }, { transform: `translateY(${i ? -34 : -18}px)`, offset: .4 }, { transform: 'none' }],
      { duration: 620, delay: i * 90, easing: 'cubic-bezier(.3,.7,.3,1)' }));
  });
}
