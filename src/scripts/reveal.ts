/**
 * Animations au défilement + petits effets d'interface.
 * Léger, sans librairie : IntersectionObserver + CSS (voir global.css).
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Découpe des titres [data-split] en mots, pour l'apparition mot par mot */
document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  let i = 0;
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      (node.textContent ?? '').split(/([ \t\n\r]+)/).forEach((part) => {
        if (!part) return;
        if (/^[ \t\n\r]+$/.test(part)) return frag.append(part);
        const outer = document.createElement('span');
        outer.className = 'split-word';
        const inner = document.createElement('span');
        inner.style.setProperty('--i', String(i++));
        inner.textContent = part;
        outer.append(inner);
        frag.append(outer);
      });
      node.parentNode?.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      [...node.childNodes].forEach(walk);
    }
  };
  [...el.childNodes].forEach(walk);
  el.classList.add('is-split');
  if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', 'fade');
});

/* 2. Décalage automatique des enfants d'un [data-stagger] */
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((parent) => {
  const step = Number(parent.dataset.stagger) || 120;
  [...parent.children].forEach((child, idx) => {
    const c = child as HTMLElement;
    if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', 'up');
    if (!c.dataset.delay) c.dataset.delay = String(idx * step);
  });
});

/* 3. Apparition à l'entrée dans l'écran */
const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
targets.forEach((el) => el.dataset.delay && el.style.setProperty('--delay', `${el.dataset.delay}ms`));

if (reduceMotion || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
  );
  targets.forEach((el) => io.observe(el));
}

/* 4. Parallaxe douce sur [data-parallax="0.15"] */
const parallax = document.querySelectorAll<HTMLElement>('[data-parallax]');
if (!reduceMotion && parallax.length) {
  let ticking = false;
  const update = () => {
    parallax.forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0.15;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  update();
}

/* 5. Effet "magnétique" sur les boutons [data-magnetic] (souris uniquement) */
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* 6. Effet 3D léger sur les cartes [data-tilt] */
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-6px)`;
      el.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
      el.style.setProperty('--my', `${(py + 0.5) * 100}%`);
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}
