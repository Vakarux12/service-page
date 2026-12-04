/**
 * Small motion helpers, shared by every page. All of it is optional: without
 * this script every element is visible and the page works the same.
 *
 *  - .reveal / [data-play]  get `.in` when they scroll into view (staggered
 *                           when several arrive together)
 *  - [data-count]           counts from data-from to its own text when revealed
 *  - nav                    hides on scroll down, returns on scroll up; a pill
 *                           slides under the link of the section you're reading
 */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------ reveal */

const revealIO = new IntersectionObserver(
  (entries) => {
    const hits = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
    hits.forEach((e, i) => {
      const el = e.target as HTMLElement;
      if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', `${Math.min(i, 6) * 80}ms`);
      el.classList.add('in');
      revealIO.unobserve(el);
      el.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
      if (el.matches('[data-count]')) count(el);
    });
  },
  { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
);
document.querySelectorAll('.reveal, [data-play]').forEach((el) => revealIO.observe(el));

/* ------------------------------------------------------------ counters */

function count(el: HTMLElement) {
  if (reduce || el.dataset.counted) return;
  el.dataset.counted = '1';
  const to = Number(el.dataset.to ?? el.textContent);
  const from = Number(el.dataset.from ?? 0);
  const delay = Number(el.dataset.delay ?? 250);
  const dur = 1400;
  const ease = (t: number) => 1 - Math.pow(2, -10 * t); // expo out
  el.textContent = String(from);
  setTimeout(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      el.textContent = String(Math.round(from + (to - from) * ease(t)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, delay);
}

/* ------------------------------------------------------------ nav */

const wrap = document.querySelector<HTMLElement>('.nav-wrap');
let lastY = scrollY;
let ticking = false;
addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      wrap?.classList.toggle('scrolled', y > 24);
      // hide while scrolling down past the hero, show again on any scroll up
      if (y > 480 && y > lastY + 6) wrap?.classList.add('away');
      else if (y < lastY - 6 || y < 480) wrap?.classList.remove('away');
      lastY = y;
      ticking = false;
    });
  },
  { passive: true }
);
// keyboard users must always be able to reach the nav
wrap?.addEventListener('focusin', () => wrap.classList.remove('away'));

const list = document.querySelector<HTMLElement>('.nav-links');
const ind = list?.querySelector<HTMLElement>('.nav-ind');
const links = [...(list?.querySelectorAll<HTMLAnchorElement>('a') ?? [])];

function moveTo(a: HTMLAnchorElement | undefined) {
  if (!ind || !list) return;
  links.forEach((l) => (l === a ? l.setAttribute('aria-current', l.hasAttribute('data-page') ? 'page' : 'true') : l.removeAttribute('aria-current')));
  if (!a) return ind.classList.remove('on');
  const box = a.getBoundingClientRect();
  const parent = list.getBoundingClientRect();
  ind.style.translate = `${box.left - parent.left}px 0`;
  ind.style.width = `${box.width}px`;
  ind.classList.add('on');
}

// The page link (e.g. "Apie mus" on /apie-mus) is active for the whole page.
const clean = (p: string) => p.replace(/\.html$/, '').replace(/\/$/, '');
const pageLink = links.find((a) => a.hasAttribute('data-page') && clean(a.pathname) === clean(location.pathname));
if (pageLink) {
  moveTo(pageLink);
} else {
  // Otherwise follow the section in view.
  const sections = links
    .map((a) => ({ a, el: a.hash && a.pathname === location.pathname ? document.querySelector<HTMLElement>(a.hash) : null }))
    .filter((s): s is { a: HTMLAnchorElement; el: HTMLElement } => !!s.el);
  const visible = new Map<Element, number>();
  const navIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
      let best: (typeof sections)[number] | undefined;
      let bestRatio = 0;
      for (const s of sections) {
        const r = visible.get(s.el) ?? 0;
        if (r > bestRatio) (best = s), (bestRatio = r);
      }
      moveTo(best?.a);
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01, 0.5, 1] }
  );
  sections.forEach((s) => navIO.observe(s.el));
}
addEventListener('resize', () => moveTo(links.find((l) => l.hasAttribute('aria-current'))));
document.fonts?.ready.then(() => moveTo(links.find((l) => l.hasAttribute('aria-current'))));

/* ------------------------------------------------------------ mobile menu */

const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
const menu = document.querySelector<HTMLElement>('#meniu');
let closeTimer: number | undefined;

function setMenu(open: boolean) {
  if (!menuBtn || !menu) return;
  if (open === (menuBtn.getAttribute('aria-expanded') === 'true')) return;
  menuBtn.setAttribute('aria-expanded', String(open));
  clearTimeout(closeTimer);
  if (open) {
    wrap?.classList.remove('away');
    menu.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('open')));
  } else {
    menu.classList.remove('open');
    closeTimer = window.setTimeout(() => (menu.hidden = true), reduce ? 0 : 320);
  }
}

menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) setMenu(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuBtn.focus();
  }
});
addEventListener('pointerdown', (e) => {
  if (wrap && !wrap.contains(e.target as Node)) setMenu(false);
});
// close it when the nav slides away or the window gets wide enough for the inline links
new MutationObserver(() => wrap?.classList.contains('away') && setMenu(false)).observe(wrap!, { attributes: true, attributeFilter: ['class'] });
matchMedia('(min-width: 720px)').addEventListener('change', (e) => e.matches && setMenu(false));
