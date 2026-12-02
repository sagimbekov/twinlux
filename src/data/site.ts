// Company facts used across the site and in structured data.
// Everything here comes from the public Twinlux listing; replace anything that is out of date.
export const site = {
  name: 'Twinlux',
  descriptor: 'светотехника',
  url: 'https://twinlux.kz',
  phone: '+7 705 608-25-00',
  phoneHref: '+77056082500',
  whatsapp: '77056082500',
  email: 'twinluxkz@gmail.com',
  city: 'Алматы',
  street: 'ул. Венецианова, 6/3',
  office: 'этаж 3, кабинет 35',
  country: 'KZ',
  geo: { lat: 43.268956, lon: 76.897315 },
};

// The site may live at the domain root (twinlux.kz) or under a sub-path (a GitHub Pages preview).
// Every internal address goes through href() so both work. It is safe to call it twice on the same path.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (path: string) => (!path.startsWith('/') || (base && path.startsWith(base + '/')) ? path : base + path);

/** True on a preview build: such a site asks search engines not to index it. */
export const isPreview = import.meta.env.PUBLIC_PREVIEW === '1';

export const nav = [
  { href: href('/catalog/'), label: 'Каталог' },
  { href: href('/resheniya/'), label: 'Решения' },
  { href: href('/partneram/'), label: 'Партнёрам' },
  { href: href('/sertifikaty/'), label: 'Сертификаты' },
  { href: href('/o-kompanii/'), label: 'О компании' },
  { href: href('/kontakty/'), label: 'Контакты' },
];

/** The short menu in the header. Everything else lives in the footer. */
export const headerNav = [
  { href: href('/catalog/'), label: 'Каталог' },
  { href: href('/resheniya/'), label: 'Решения' },
  { href: href('/kontakty/'), label: 'Контакты' },
];

/** Links for the bottom row of the footer. */
export const footerNav = [
  { href: href('/obekty/'), label: 'Объекты' },
  { href: href('/kalkulyator-ekonomii/'), label: 'Калькулятор экономии' },
  { href: href('/partneram/'), label: 'Партнёрам' },
  { href: href('/sertifikaty/'), label: 'Сертификаты' },
  { href: href('/o-kompanii/'), label: 'О компании' },
  { href: href('/kontakty/'), label: 'Контакты' },
];

/** WhatsApp link with a ready first message. */
export function whatsappLink(text = 'Здравствуйте! Пришлите, пожалуйста, прайс-лист Twinlux.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('ru-RU').format(value).replace(/ /g, ' ') + ' ₸';
}

/** First sentence of a paragraph, for short tile captions. */
export function firstSentence(text: string) {
  return text.split('. ')[0].replace(/\.$/, '') + '.';
}
