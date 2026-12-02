// Interactive parts of the site that are not motion: the light switch (theme),
// the request list and the savings calculator.
// Listeners are bound once on the document, so they keep working after in-site navigation.

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const number = (value) => new Intl.NumberFormat('ru-RU').format(Math.round(value)).replace(/ /g, ' ');
const WHATSAPP = '77056082500';
const whatsapp = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

/* ───────── Light switch ───────── */

function syncSwitch() {
  const light = root.dataset.theme === 'light';
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(light));
    button.setAttribute('aria-label', light ? 'Выключить свет: тёмная тема' : 'Включить свет: светлая тема');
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

function addToList(slug, name, qty) {
  const items = readList();
  const found = items.find((item) => item.slug === slug);
  if (found) found.qty += qty;
  else items.push({ slug, name, qty });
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
      minus.setAttribute('aria-label', 'Уменьшить количество');
      const input = Object.assign(document.createElement('input'), { type: 'number', min: '1', value: String(item.qty) });
      input.setAttribute('aria-label', `Количество: ${item.name}`);
      const plus = Object.assign(document.createElement('button'), { type: 'button', textContent: '+' });
      plus.dataset.step = '1';
      plus.setAttribute('aria-label', 'Увеличить количество');
      controls.append(minus, input, plus);
      const remove = Object.assign(document.createElement('button'), { type: 'button', className: 'remove', textContent: 'Убрать' });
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
  if (summary) summary.textContent = `Позиций: ${items.length}, всего ${number(total)} шт.`;
  const send = document.querySelector('[data-request-send]');
  if (send) {
    const lines = items.map((item, i) => `${i + 1}. ${item.name} — ${item.qty} шт.`);
    send.href = whatsapp(`Здравствуйте! Заявка с сайта Twinlux:\n${lines.join('\n')}\n\nПришлите, пожалуйста, цены и сроки поставки.`);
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
    out('payback', months >= 24 ? `${(months / 12).toFixed(1).replace('.', ',')} года` : `${Math.ceil(months)} мес.`);
  }
  const send = form.querySelector('[data-calc-send]');
  if (send) {
    send.href = whatsapp(
      `Здравствуйте! Посчитал экономию на сайте Twinlux:\n` +
        `Светильников: ${number(count)} шт., было ${number(oldW)} Вт, станет ${number(newW)} Вт.\n` +
        `Работа: ${number(hours)} ч в день, ${number(days)} дней в году, тариф ${number(tariff)} ₸.\n` +
        `Экономия: около ${number(money)} ₸ в год.\n\nПодберите, пожалуйста, светильники и пришлите цены.`
    );
  }
}

/* ───────── Wiring ───────── */

function onClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const toggle = target.closest('[data-theme-toggle]');
  if (toggle) return toggleTheme(toggle);

  const add = target.closest('[data-add]');
  if (add) {
    const scope = add.closest('[data-add-scope]');
    const qty = Math.max(1, Number(scope?.querySelector('[data-qty]')?.value) || 1);
    addToList(add.dataset.slug, add.dataset.name, qty);
    const label = add.textContent;
    add.textContent = 'Добавлено';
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
