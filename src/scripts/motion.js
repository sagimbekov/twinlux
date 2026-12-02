// Site motion. Everything here is about light: blocks appear as you reach them,
// a soft light follows the cursor, and pinned scenes are driven by scrolling.
// Nothing runs for visitors who ask their system for reduced motion.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// Keep this list in step with the selector of the same name in global.css.
const REVEAL =
  'main :is(.section-head, .grid > *, .points > li, .band, .prose, table.specs, .faq, .hero-text > *, .media, .summary > *, .jump, .flame-stage, .timeline li, .cat-strip)';

let scenes = [];
let parallax = [];
let lists = [];
let light = null;
let ticking = false;
let headerHeight = 0;

// Pinned scenes stop right under the sticky header, so its height is shared with the styles.
function measureHeader() {
  const header = document.querySelector('.site-header');
  headerHeight = header ? header.offsetHeight : 0;
  document.documentElement.style.setProperty('--header-h', headerHeight + 'px');
}

function setupReveal() {
  const targets = [...document.querySelectorAll(REVEAL)];
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
  );
  targets.forEach((el) => {
    // Siblings appear one after another.
    const index = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
    el.style.setProperty('--i', String(Math.min(index, 7)));
    observer.observe(el);
  });
}

// Pinned scenes. Scroll position inside the scene becomes a number from 0 to 1,
// and each kind of scene turns that number into what it shows.
function updateScene(scene) {
  const rect = scene.getBoundingClientRect();
  const pin = scene.firstElementChild;
  const range = rect.height - pin.offsetHeight;
  const p = range > 0 ? Math.min(1, Math.max(0, (headerHeight - rect.top) / range)) : 0;
  scene.style.setProperty('--p', p.toFixed(4));
  const kind = scene.dataset.scene;

  if (kind === 'cct') {
    // Colour temperature: 3000 K at the start, 4000 K in the middle, 6500 K at the end.
    const kelvin = p < 0.5 ? 3000 + 1000 * (p / 0.5) : 4000 + 2500 * ((p - 0.5) / 0.5);
    scene.style.setProperty('--warm', (Math.max(0, 1 - 2 * p) * 0.9).toFixed(3));
    scene.style.setProperty('--cool', (Math.max(0, 2 * p - 1) * 0.9).toFixed(3));
    const readout = scene.querySelector('[data-cct-k]');
    if (readout) readout.textContent = String(Math.round(kelvin / 50) * 50);
    setStep(scene, p < 0.34 ? 0 : p < 0.67 ? 1 : 2);
    return;
  }
  const steps = Number(scene.dataset.steps || 3);
  setStep(scene, Math.min(steps - 1, Math.floor(p * steps)));
}

function setStep(scene, step) {
  if (scene.dataset.step !== String(step)) scene.dataset.step = String(step);
}

// Lists of large links: the line nearest the middle of the screen is the brightest.
function updateList(list) {
  const middle = innerHeight / 2;
  [...list.children].forEach((item) => {
    const rect = item.getBoundingClientRect();
    const distance = Math.abs(rect.top + rect.height / 2 - middle);
    item.style.setProperty('--lit', Math.max(0, 1 - distance / (innerHeight * 0.3)).toFixed(3));
  });
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const root = document.documentElement;
    const max = root.scrollHeight - innerHeight;
    root.style.setProperty('--scroll', max > 0 ? (scrollY / max).toFixed(4) : '0');
    root.classList.toggle('scrolled', scrollY > innerHeight * 0.6);
    scenes.forEach(updateScene);
    lists.forEach(updateList);
    parallax.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight;
      el.style.setProperty('--shift', (offset * -22).toFixed(1) + 'px');
    });
  });
}

// A soft light follows the cursor; tiles and panels get their own glow under it.
function onPointer(event) {
  if (light) light.style.transform = `translate3d(${event.clientX - 320}px, ${event.clientY - 320}px, 0)`;
  const target = event.target instanceof Element ? event.target.closest('.tile, .band, .card') : null;
  if (!target) return;
  const rect = target.getBoundingClientRect();
  target.style.setProperty('--mx', event.clientX - rect.left + 'px');
  target.style.setProperty('--my', event.clientY - rect.top + 'px');
}

// Colour temperature buttons on product pages.
function onClick(event) {
  const button = event.target instanceof Element ? event.target.closest('[data-cct]') : null;
  if (!button) return;
  const group = button.parentElement;
  group.querySelectorAll('[data-cct]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  const frame = document.querySelector('[data-cct-frame]');
  if (frame) frame.dataset.mode = button.dataset.cct;
}

function init() {
  if (document.body.dataset.motion) return;
  document.body.dataset.motion = '1';
  window.__twinluxMotion = true;

  if (reduce) {
    document.documentElement.classList.add('reveal-all');
    return;
  }
  // On the home page the blocks wait for the intro to finish, then the tour starts.
  if (document.documentElement.classList.contains('intro-on')) {
    document.addEventListener('twinlux:intro-done', setupReveal, { once: true });
  } else {
    setupReveal();
  }
  measureHeader();
  scenes = [...document.querySelectorAll('[data-scene]')];
  parallax = [...document.querySelectorAll('[data-parallax]')];
  lists = [...document.querySelectorAll('[data-lightup]')];
  if (fine && !document.querySelector('.cursor-light')) {
    light = document.createElement('div');
    light.className = 'cursor-light';
    light.setAttribute('aria-hidden', 'true');
    document.body.append(light);
  } else {
    light = document.querySelector('.cursor-light');
  }
  onScroll();
}

if (!window.__twinluxMotionBound) {
  window.__twinluxMotionBound = true;
  document.addEventListener('click', onClick);
  if (!reduce) {
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => {
      measureHeader();
      onScroll();
    });
    if (fine) document.addEventListener('pointermove', onPointer, { passive: true });
  }
  // Fires on the first load and after every in-site navigation.
  document.addEventListener('astro:page-load', init);
}
init();
