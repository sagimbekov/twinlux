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

/** The descriptor and the address in the other languages. Change them together with the Russian ones above. */
export const siteTexts = {
  ru: { descriptor: site.descriptor, city: site.city, street: site.street, office: site.office, countryName: 'Казахстан' },
  kk: { descriptor: 'жарық техникасы', city: 'Алматы', street: 'Венецианов көшесі, 6/3', office: '3-қабат, 35-кабинет', countryName: 'Қазақстан' },
  en: { descriptor: 'lighting', city: 'Almaty', street: '6/3 Venetsianov St.', office: 'floor 3, office 35', countryName: 'Kazakhstan' },
};

// Menus. `key` is the name of the label in the `nav` part of src/i18n/ui.*.ts;
// the link is made for the language of the page by lhref() from src/i18n.
export type NavKey = 'catalog' | 'solutions' | 'partners' | 'certificates' | 'about' | 'contacts' | 'projects' | 'calculator';

/** The short menu in the header. Everything else lives in the footer. */
export const headerNav: { path: string; key: NavKey }[] = [
  { path: '/catalog/', key: 'catalog' },
  { path: '/resheniya/', key: 'solutions' },
  { path: '/kontakty/', key: 'contacts' },
];

/** Links for the bottom row of the footer. */
export const footerNav: { path: string; key: NavKey }[] = [
  { path: '/obekty/', key: 'projects' },
  { path: '/kalkulyator-ekonomii/', key: 'calculator' },
  { path: '/partneram/', key: 'partners' },
  { path: '/sertifikaty/', key: 'certificates' },
  { path: '/o-kompanii/', key: 'about' },
  { path: '/kontakty/', key: 'contacts' },
];

/** WhatsApp link with a ready first message. The message texts are in the `wa` part of src/i18n/ui.*.ts. */
export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** First sentence of a paragraph, for short tile captions. */
export function firstSentence(text: string) {
  return text.split('. ')[0].replace(/\.$/, '') + '.';
}
