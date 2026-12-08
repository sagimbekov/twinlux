// Interactive parts of the site that are not motion: the light switch (theme),
// the request list and the savings calculator.
// Listeners are bound once on the document, so they keep working after in-site navigation.

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Words in the language of the page. Base.astro writes them into the page from the `js` part of src/i18n/ui.*.ts;
// they are read again after each in-site navigation, because the next page may be in another language.
let T = {};
function readTexts() {
  try {
    T = JSON.parse(document.getElementById('ui-texts')?.textContent || '{}');
  } catch {
    T = {};
  }
}
readTexts();
const fill = (text, values) => String(text ?? '').replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));
const number = (value, digits = 0) =>
  new Intl.NumberFormat(T.locale || 'ru-RU', { maximumFractionDigits: digits })
    .format(digits ? value : Math.round(value))
    .replace(/[\u00a0\u202f]/g, ' ');
const WHATSAPP = '77056082500';
const whatsapp = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

/* ───────── Light switch ───────── */

function syncSwitch() {
  const light = root.dataset.theme === 'light';
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(light));
    button.setAttribute('aria-label', light ? T.themeOff : T.themeOn);
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', light ? '#f5f4ef' : '#0b0e14');
}

function toggleTheme(button) {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem('twinlux-theme', next);
    } catch {}
    syncSwitch();
  };
  if (reduce || !document.startViewTransition) {
    apply();
    return;
  }
  // The new look spreads from the switch like light filling a room.
  const rect = button.getBoundingClientRect();
  root.style.setProperty('--tx', rect.left + rect.width / 2 + 'px');
  root.style.setProperty('--ty', rect.top + rect.height / 2 + 'px');
  root.classList.add('theme-switching');
  document.startViewTransition(apply).finished.finally(() => root.classList.remove('theme-switching'));
}

/* ───────── Request list ───────── */

const KEY = 'twinlux-request';

function readList() {
  try {
    const items = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

function writeList(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
  renderList();
}

function addToList(slug, name, qty, code) {
  const items = readList();
  const found = items.find((item) => item.slug === slug);
  if (found) found.qty += qty;
  // The name is kept in the language it was added in; the code tells the manager which product it is.
  else items.push({ slug, name, qty, code });
  writeList(items);
}

function renderList() {
  const items = readList();
  const total = items.reduce((sum, item) => sum + item.qty, 0);
  root.classList.toggle('has-request', items.length > 0);
  document.querySelectorAll('[data-request-count]').forEach((el) => (el.textContent = String(items.length)));

  const list = document.querySelector('[data-request-items]');
  if (!list) return;
  list.replaceChildren(
    ...items.map((item) => {
      const row = document.createElement('li');
      row.dataset.slug = item.slug;
      const name = document.createElement('span');
      name.className = 'name';
      name.textContent = item.name;
      const controls = document.createElement('span');
      controls.className = 'qty';
      const minus = Object.assign(document.createElement('button'), { type: 'button', textContent: '−' });
      minus.dataset.step = '-1';
      minus.setAttribute('aria-label', T.less);
      const input = Object.assign(document.createElement('input'), { type: 'number', min: '1', value: String(item.qty) });
      input.setAttribute('aria-label', fill(T.qtyOf, { name: item.name }));
      const plus = Object.assign(document.createElement('button'), { type: 'button', textContent: '+' });
      plus.dataset.step = '1';
      plus.setAttribute('aria-label', T.more);
      controls.append(minus, input, plus);
      const remove = Object.assign(document.createElement('button'), { type: 'button', className: 'remove', textContent: T.remove });
      remove.dataset.remove = '1';
      row.append(name, controls, remove);
      return row;
    })
  );
  const empty = document.querySelector('[data-request-empty]');
  if (empty) empty.hidden = items.length > 0;
  const foot = document.querySelector('[data-request-foot]');
  if (foot) foot.hidden = items.length === 0;
  const summary = document.querySelector('[data-request-summary]');
  if (summary) summary.textContent = fill(T.summary, { count: items.length, total: number(total) });
  const send = document.querySelector('[data-request-send]');
  if (send) {
    const lines = items.map((item, i) => fill(item.code ? T.lineCode : T.line, { i: i + 1, name: item.name, code: item.code, qty: item.qty }));
    send.href = whatsapp(fill(T.requestMessage, { lines: lines.join('\n') }));
  }
}

function setQty(slug, qty) {
  const items = readList();
  const found = items.find((item) => item.slug === slug);
  if (!found) return;
  found.qty = Math.max(1, Math.min(99999, Math.round(qty) || 1));
  writeList(items);
}

/* ───────── Savings calculator ───────── */

function updateCalc(form) {
  const field = (name) => form.querySelector(`[data-f="${name}"]`);
  const value = (name) => Math.max(0, Number(String(field(name)?.value || '').replace(',', '.')) || 0);
  const out = (name, text) => {
    const el = form.querySelector(`[data-o="${name}"]`);
    if (el) el.textContent = text;
  };
  const oldW = value('old');
  const newW = value('new');
  const count = value('n');
  const hours = Math.min(24, value('hours'));
  const days = Math.min(366, value('days'));
  const tariff = value('tariff');
  const price = value('price');

  const oldKwh = (oldW / 1000) * count * hours * days;
  const newKwh = (newW / 1000) * count * hours * days;
  const savedKwh = Math.max(0, oldKwh - newKwh);
  const money = savedKwh * tariff;
  const share = oldKwh > 0 ? (savedKwh / oldKwh) * 100 : 0;

  out('money', number(money));
  out('kwh', number(savedKwh));
  out('share', number(share));
  out('oldKwh', number(oldKwh));
  out('newKwh', number(newKwh));
  form.style.setProperty('--new', oldKwh > 0 ? ((newKwh / oldKwh) * 100).toFixed(1) + '%' : '0%');

  const payback = form.querySelector('[data-payback]');
  if (payback) {
    const months = money > 0 && price > 0 ? (price * count) / (money / 12) : 0;
    payback.hidden = !(months > 0);
    out('payback', months >= 24 ? fill(T.years, { n: number(months / 12, 1) }) : fill(T.months, { n: Math.ceil(months) }));
  }
  const send = form.querySelector('[data-calc-send]');
  if (send) {
    send.href = whatsapp(
      fill(T.calcMessage, {
        count: number(count),
        old: number(oldW),
        new: number(newW),
        hours: number(hours),
        days: number(days),
        tariff: number(tariff),
        money: number(money),
      })
    );
  }
}

/* ───────── Statistics ───────── */

// Names a press on the main buttons for Microsoft Clarity, the same name in every language of the site:
// ask_price, request_add, request_send, calc_send (set as data-event in the markup, request_add by data-add)
// and whatsapp_click, phone_click, email_click for every other WhatsApp, phone and e-mail link.
// Clarity is loaded on the real site only (see Base.astro); on the draft this does nothing.
function track(target) {
  const el = target.closest('[data-event], [data-add], a[href]');
  if (!el || typeof window.clarity !== 'function') return;
  const link = el.getAttribute('href') || '';
  const name =
    el.dataset.event ||
    (el.hasAttribute('data-add') && 'request_add') ||
    (link.startsWith('tel:') && 'phone_click') ||
    (link.startsWith('mailto:') && 'email_click') ||
    (link.includes('wa.me/') && 'whatsapp_click');
  if (name) window.clarity('event', name);
}

/* ───────── Wiring ───────── */

function onClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  track(target);

  const toggle = target.closest('[data-theme-toggle]');
  if (toggle) return toggleTheme(toggle);

  const add = target.closest('[data-add]');
  if (add) {
    const scope = add.closest('[data-add-scope]');
    const qty = Math.max(1, Number(scope?.querySelector('[data-qty]')?.value) || 1);
    addToList(add.dataset.slug, add.dataset.name, qty, add.dataset.code);
    const label = add.textContent;
    add.textContent = T.added;
    add.classList.add('added');
    setTimeout(() => {
      add.textContent = label;
      add.classList.remove('added');
    }, 1400);
    return;
  }

  const dialog = document.querySelector('[data-request-dialog]');
  if (target.closest('[data-request-open]') && dialog) return dialog.showModal();
  if (target.closest('[data-request-close]') && dialog) return dialog.close();
  if (target === dialog) return dialog.close(); // click on the backdrop
  if (target.closest('[data-request-clear]')) return writeList([]);

  const row = target.closest('[data-request-items] li');
  if (row) {
    if (target.closest('[data-remove]')) return writeList(readList().filter((item) => item.slug !== row.dataset.slug));
    const step = target.closest('[data-step]');
    if (step) {
      const current = readList().find((item) => item.slug === row.dataset.slug);
      if (current) setQty(row.dataset.slug, current.qty + Number(step.dataset.step));
    }
  }
}

function onChange(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const row = target.closest('[data-request-items] li');
  if (row && target.matches('input')) return setQty(row.dataset.slug, Number(target.value));
}

function onInput(event) {
  const target = event.target instanceof Element ? event.target : null;
  const form = target?.closest('[data-calc]');
  if (!form) return;
  if (target.matches('[data-f="preset"]')) {
    const option = target.selectedOptions[0];
    if (option?.dataset.old) {
      form.querySelector('[data-f="old"]').value = option.dataset.old;
      form.querySelector('[data-f="new"]').value = option.dataset.new;
    }
  } else if (target.matches('[data-f="old"], [data-f="new"]')) {
    form.querySelector('[data-f="preset"]').value = 'custom';
  }
  updateCalc(form);
}

function init() {
  readTexts();
  syncSwitch();
  renderList();
  document.querySelectorAll('[data-calc]').forEach(updateCalc);
}

if (!window.__twinluxUiBound) {
  window.__twinluxUiBound = true;
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  document.addEventListener('input', onInput);
  document.addEventListener('astro:page-load', init);
  // Another tab changed the list.
  addEventListener('storage', (event) => {
    if (event.key === KEY) renderList();
  });
}
init();
