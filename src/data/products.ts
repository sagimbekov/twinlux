// The catalog. Product names, codes and pictures come from the Twinlux price list through
// scripts/import-pricelist.py (see catalog.json). Prices are not kept: every product has a request button.
// This file adds what the price list does not have: sections for the site, addresses, parsed specs and texts.
//
// Manual changes live in catalog-edits.json, so a new import of the price list does not erase them:
//   hidden    - product codes that should not be shown
//   extra     - products that are not in the price list: { code, name, unit, section, image? }
//               (section is the name or the address of an existing section, e.g. "led-paneli")
//   overrides - per product code: { name?, summary?, description?: string[], specs?: [label, value][], image? }
//   pictures  - per product code: corrections to the picture file (crop, quarter turn). They are applied by
//               scripts/optimize-product-images.mjs, which explains the format.
import catalog from './catalog.json';
import edits from './catalog-edits.json';
import { href } from './site';

export interface Category {
  slug: string;
  name: string;
  /** Short name for menus and breadcrumbs. */
  short: string;
  title: string;
  description: string;
  intro: string;
  /** One sentence used in product descriptions of this section. */
  about: string;
  uses: string[];
  /** Solution pages this section belongs to. */
  solutions: string[];
}

export interface Product {
  slug: string;
  code: string;
  category: string;
  name: string;
  unit: string;
  /** One line under the name on cards. */
  summary: string;
  description: string[];
  specs: [string, string][];
  /** Has selectable colour temperature. */
  cct: boolean;
  /** Picture id in src/assets/products, when the price list has one. */
  image?: string;
  uses: string[];
  solutions: string[];
}

// Sections of the price list, in its order, with the texts the site needs.
const SECTIONS: Record<string, Category> = {
  'LED ПАНЕЛИ': {
    slug: 'led-paneli', name: 'Светодиодные панели', short: 'LED-панели',
    title: 'Светодиодные панели оптом в Алматы',
    description: 'Светодиодные панели Twinlux 595×595, 300×1200, 595×1195 для офисов, школ и магазинов. Оптом по Казахстану, цена по запросу.',
    intro: 'Панели дают ровный свет без бликов и встают в стандартный подвесной потолок. Их выбирают для офисов, учебных классов и торговых залов.',
    about: 'Панель встраивается в подвесной потолок и даёт ровный свет без бликов.',
    uses: ['Офисы', 'Учебные классы', 'Торговые залы', 'Общественные помещения'],
    solutions: ['ofis', 'shkola-i-detskiy-sad'],
  },
  'БАП': {
    slug: 'bloki-avariynogo-pitaniya', name: 'Блоки аварийного питания', short: 'БАП',
    title: 'Блоки аварийного питания (БАП) для светильников',
    description: 'Блоки аварийного питания Twinlux для светодиодных светильников и панелей. Оптом по Казахстану, цена по запросу.',
    intro: 'Блок аварийного питания переводит светильник на аккумулятор, когда пропадает сеть, и превращает обычный светильник в аварийный.',
    about: 'Блок питает светильник от аккумулятора при отключении сети.',
    uses: ['Пути эвакуации', 'Офисы', 'Школы', 'Торговые центры'],
    solutions: ['ofis', 'shkola-i-detskiy-sad'],
  },
  'АЛЮМИНИЕВЫЕ LED СВЕТИЛЬНИКИ': {
    slug: 'alyuminievye-svetilniki', name: 'Алюминиевые LED-светильники', short: 'Алюминиевые',
    title: 'Алюминиевые накладные LED-светильники',
    description: 'Накладные светодиодные светильники Twinlux в алюминиевом корпусе с выбором цветовой температуры. Оптом по Казахстану.',
    intro: 'Круглые накладные светильники в алюминиевом корпусе для холлов, коридоров и общественных зон.',
    about: 'Корпус из алюминия отводит тепло и выглядит аккуратно на открытом потолке.',
    uses: ['Холлы', 'Коридоры', 'Общественные зоны'],
    solutions: ['ofis'],
  },
  'Светильники LED': {
    slug: 'interernye-svetilniki', name: 'Интерьерные LED-светильники', short: 'Интерьерные',
    title: 'Интерьерные светодиодные светильники: накладные, встраиваемые, трековые',
    description: 'Интерьерные светильники Twinlux: накладные, встраиваемые и поворотные модели, гибкий неон и драйверы. Оптом по Казахстану.',
    intro: 'Накладные, встраиваемые и поворотные светильники для офисов, магазинов, кафе и жилых проектов. В этом же разделе гибкий неон и драйверы.',
    about: 'Модель из линейки интерьерных светильников для коммерческих и жилых помещений.',
    uses: ['Офисы', 'Магазины', 'Кафе и рестораны', 'Жилые проекты'],
    solutions: ['ofis'],
  },
  'Светильники Magnetic': {
    slug: 'magnitnye-i-lineynye-svetilniki', name: 'Магнитные и линейные светильники', short: 'Магнитные и линейные',
    title: 'Магнитные трековые и линейные подвесные светильники',
    description: 'Магнитная трековая система Twinlux: светильники, шинопроводы и драйверы, а также линейные подвесные светильники. Оптом по Казахстану.',
    intro: 'Магнитная трековая система позволяет переставлять светильники без инструмента. В разделе также линейные и дизайнерские подвесные светильники.',
    about: 'Светильники и комплектующие для магнитной трековой системы и линейного света.',
    uses: ['Офисы', 'Шоурумы', 'Магазины', 'Рестораны'],
    solutions: ['ofis'],
  },
  'ГЕРМЕТИЧНЫЕ СВЕТИЛЬНИКИ': {
    slug: 'germetichnye-svetilniki', name: 'Герметичные светильники', short: 'Герметичные',
    title: 'Герметичные светильники IP65 оптом в Алматы',
    description: 'Пылевлагозащищённые светильники Twinlux IP54, IP65 и IP66 для паркингов, складов, подъездов и влажных помещений. Оптом по Казахстану.',
    intro: 'Закрытый корпус не пропускает пыль и воду. Такие светильники ставят в паркингах, на складах, в подъездах и влажных помещениях.',
    about: 'Закрытый корпус защищает светильник от пыли и влаги.',
    uses: ['Паркинги', 'Склады', 'Подъезды и коридоры', 'Влажные помещения'],
    solutions: ['parking', 'sklad-i-proizvodstvo', 'shkola-i-detskiy-sad', 'sportzal-i-basseyn'],
  },
  'АВАРИЙНЫЕ СВЕТИЛЬНИКИ': {
    slug: 'avariynye-svetilniki', name: 'Аварийные светильники', short: 'Аварийные',
    title: 'Аварийные светильники и указатели выхода',
    description: 'Аварийные светодиодные светильники и указатели выхода Twinlux с автономной работой 1,5 и 3 часа. Оптом по Казахстану.',
    intro: 'Аварийные светильники и указатели показывают путь эвакуации, когда основное освещение отключено.',
    about: 'Светильник работает от встроенного аккумулятора при отключении сети.',
    uses: ['Офисы', 'Школы', 'Торговые центры', 'Склады'],
    solutions: ['ofis', 'shkola-i-detskiy-sad', 'sklad-i-proizvodstvo'],
  },
  'ФАСАДНЫЕ СВЕТИЛЬНИКИ': {
    slug: 'fasadnye-svetilniki', name: 'Фасадные светильники', short: 'Фасадные',
    title: 'Фасадные светильники для архитектурной подсветки',
    description: 'Настенные фасадные светильники Twinlux для подсветки зданий, входных групп и колонн. Оптом по Казахстану.',
    intro: 'Настенные светильники подчёркивают архитектуру здания и освещают проходы вдоль стен.',
    about: 'Настенный светильник для подсветки фасадов и входных групп.',
    uses: ['Фасады зданий', 'Входные группы', 'Колонны и пилоны'],
    solutions: ['ulitsa-i-territoriya'],
  },
  'ПРОЖЕКТОРЫ': {
    slug: 'prozhektory', name: 'Светодиодные прожекторы', short: 'Прожекторы',
    title: 'Светодиодные прожекторы от 50 до 500 Вт',
    description: 'Светодиодные прожекторы Twinlux FLASH и STORM от 50 до 500 Вт, IP65 и IP66, для территорий, площадок и фасадов. Оптом по Казахстану.',
    intro: 'Прожекторы освещают территории, строительные площадки, склады под открытым небом и фасады.',
    about: 'Прожектор даёт направленный свет и рассчитан на работу под открытым небом.',
    uses: ['Территории предприятий', 'Строительные площадки', 'Фасады', 'Парковки'],
    solutions: ['ulitsa-i-territoriya', 'sklad-i-proizvodstvo'],
  },
  'Подвесные СВЕТИЛЬНИКИ HIGHBAY(ДСП)': {
    slug: 'promyshlennye-svetilniki', name: 'Промышленные светильники', short: 'Промышленные',
    title: 'Промышленные светодиодные светильники для складов и цехов',
    description: 'Подвесные промышленные светильники Twinlux для высоких пролётов: склады, цеха, логистические центры. Оптом по Казахстану.',
    intro: 'Светильники для высоких потолков дают много света с одной точки подвеса. Их используют на складах, в цехах и спортивных залах.',
    about: 'Подвесной светильник для помещений с высокими потолками.',
    uses: ['Склады', 'Производственные цеха', 'Логистические центры', 'Спортивные залы'],
    solutions: ['sklad-i-proizvodstvo', 'sportzal-i-basseyn'],
  },
  'КОНСОЛЬНЫЕ СВЕТИЛЬНИКИ (ДКУ)': {
    slug: 'ulichnye-svetilniki', name: 'Уличные светильники', short: 'Уличные',
    title: 'Уличные светодиодные светильники ДКУ оптом',
    description: 'Консольные уличные светильники Twinlux ДКУ OPTIMA от 60 до 200 Вт, IP66, для дорог, дворов и территорий предприятий.',
    intro: 'Консольные светильники ставят на опоры вдоль дорог, во дворах и на территориях предприятий. Корпус рассчитан на дождь, пыль и перепады температуры.',
    about: 'Консольный светильник ставят на опору для освещения дорог и территорий.',
    uses: ['Улицы и дороги', 'Дворы', 'Территории предприятий', 'Парковки'],
    solutions: ['ulitsa-i-territoriya', 'parking'],
  },
  'СИЗЫ-КЛЕММЫ': {
    slug: 'klemmy-i-zazhimy', name: 'Клеммы и соединительные зажимы', short: 'Клеммы',
    title: 'Клеммы и соединительные изолирующие зажимы (СИЗ)',
    description: 'Соединительные изолирующие зажимы и клеммы Twinlux для электромонтажа. Оптом по Казахстану.',
    intro: 'Зажимы и клеммы для быстрого и надёжного соединения проводов при монтаже освещения и электропроводки.',
    about: 'Изделие для соединения проводов при электромонтаже.',
    uses: ['Монтаж освещения', 'Электропроводка', 'Распределительные коробки'],
    solutions: [],
  },
  'РОЗЕТКИ-ВЫКЛЮЧАТЕЛИ': {
    slug: 'rozetki-i-vyklyuchateli', name: 'Розетки и выключатели', short: 'Розетки и выключатели',
    title: 'Розетки и выключатели для открытой установки',
    description: 'Розетки и выключатели Twinlux Bianco для открытой установки. Оптом по Казахстану.',
    intro: 'Розетки и выключатели серии Bianco для открытой установки в жилых и технических помещениях.',
    about: 'Изделие серии Bianco для открытой установки.',
    uses: ['Технические помещения', 'Склады', 'Жилые помещения'],
    solutions: [],
  },
  'НАПОЛЬНЫЕ РОЗЕТКИ': {
    slug: 'napolnye-lyuchki', name: 'Напольные и настольные лючки', short: 'Лючки',
    title: 'Напольные и настольные лючки с розетками',
    description: 'Напольные и настольные лючки Twinlux, выдвижные колонны и модули для них: розетки, USB, RJ45. Оптом по Казахстану.',
    intro: 'Лючки выводят розетки, USB и сетевые разъёмы туда, где до стены далеко: в центр переговорной, open space или торгового зала.',
    about: 'Лючок выводит розетки и разъёмы в пол или в столешницу.',
    uses: ['Open space', 'Переговорные', 'Конференц-залы', 'Торговые залы'],
    solutions: ['ofis'],
  },
  'АВТОМАТЫ': {
    slug: 'avtomaticheskie-vyklyuchateli', name: 'Автоматические выключатели и УЗО', short: 'Автоматы',
    title: 'Автоматические выключатели и УЗО',
    description: 'Автоматические выключатели Twinlux TL10T от 6 до 100 А и УЗО для электрических щитов. Оптом по Казахстану.',
    intro: 'Автоматические выключатели защищают линии от перегрузки и короткого замыкания, УЗО от тока утечки.',
    about: 'Аппарат защиты для установки в электрический щит на DIN-рейку.',
    uses: ['Электрические щиты', 'Жилые дома', 'Коммерческие объекты'],
    solutions: [],
  },
};

const TRANSLIT: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
  п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu',
  я: 'ya', ғ: 'g', қ: 'k', ң: 'n', ө: 'o', ұ: 'u', ү: 'u', һ: 'h', і: 'i', ә: 'a', '×': 'x', '²': '2',
};

function slugify(text: string) {
  const latin = [...text.toLowerCase()].map((char) => TRANSLIT[char] ?? char).join('');
  const slug = latin.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return slug.length > 80 ? slug.slice(0, 80).replace(/-[^-]*$/, '') : slug;
}

const KEEP_UPPER = /^(ДКУ|ДСП|ДПО|БАП|УЗО|ВД1|\(?ШЫҒУ\/ВЫХОД\/EXIT\)?)$/;

/** The price list writes some names in capitals and adds the brand to each; the site shows a calm name. */
function cleanName(raw: string) {
  let name = raw.replace(/twin\s?lux/gi, ' ').replace(/\sNEW\b/g, ' ').replace(/\s+/g, ' ').replace(/\s([,)])/g, '$1').trim();
  const letters = [...name].filter((c) => /[А-ЯЁа-яё]/.test(c));
  const upper = letters.filter((c) => c === c.toUpperCase()).length;
  if (letters.length && upper / letters.length > 0.6) {
    name = name
      .split(' ')
      .map((word) => (/[А-ЯЁ]/.test(word) && word === word.toUpperCase() && !KEEP_UPPER.test(word) ? word.toLowerCase() : word))
      .join(' ');
    name = name.charAt(0).toUpperCase() + name.slice(1);
  }
  return name;
}

const COLOURS: Record<string, string> = { WH: 'белый', WHITE: 'белый', BK: 'чёрный', BLACK: 'чёрный', BL: 'чёрный', GR: 'серый' };

/** Reads the specs that are written into the product name. */
function parseSpecs(name: string, code: string, unit: string): [string, string][] {
  const specs: [string, string][] = [['Код', code]];
  const power = name.match(/(\d+\s?[x×х]\s?\d+|\d+(?:[–-]\d+)?)\s?W\b/i);
  if (power) specs.push(['Мощность', power[1].replace(/\s?[xх×]\s?/, '×') + ' Вт']);
  if (/3CCT/i.test(name)) specs.push(['Цветовая температура', '3CCT, три режима']);
  else {
    const kelvin = name.match(/\b(\d{4})\s?K\b/);
    if (kelvin) specs.push(['Цветовая температура', kelvin[1] + ' K']);
  }
  const ip = name.match(/\bIP\s?(\d{2})\b/);
  if (ip) specs.push(['Степень защиты', 'IP' + ip[1]]);
  const size = name.match(/\b(\d{3,4})\s?[×xх]\s?(\d{3,4})\b/);
  if (size) specs.push(['Размер', `${size[1]} × ${size[2]} мм`]);
  const round = name.match(/\bD(\d{2,4})(?:\s?[xх×]\s?(\d{2,4})|\s?H(\d{2,4}))?/);
  if (round) specs.push(['Размер', `диаметр ${round[1]} мм` + (round[2] || round[3] ? `, высота ${round[2] || round[3]} мм` : '')]);
  const length = name.match(/\b(\d{3,4})\s?мм\b/);
  if (length && !size) specs.push(['Длина', `${length[1]} мм`]);
  const volts = name.match(/\b(\d{2,3})\s?V\b/);
  if (volts) specs.push(['Напряжение', `${volts[1]} В`]);
  const poles = name.match(/\b([1-4])P\b/);
  if (poles) specs.push(['Число полюсов', poles[1]]);
  const amps = name.match(/\b(\d{1,3})\s?A\b/);
  if (amps && poles) specs.push(['Номинальный ток', `${amps[1]} А`]);
  const breaking = name.match(/\b(\d+)\s?kA\b/);
  if (breaking) specs.push(['Отключающая способность', `${breaking[1]} кА`]);
  const leak = name.match(/\b(\d+)\s?mA\b/);
  if (leak) specs.push(['Ток утечки', `${leak[1]} мА`]);
  if (/датчик|RADAR/i.test(name)) specs.push(['Датчик', /движения/i.test(name) ? 'Датчик движения' : 'Микроволновый датчик']);
  const hours = name.match(/(\d(?:,\d)?)\s?ч\b/i);
  if (hours) specs.push(['Автономная работа', `${hours[1]} ч`]);
  const colours = [...new Set((name.match(/\b(WH|WHITE|BK|BLACK|BL|GR)\b/g) || []).map((c) => COLOURS[c]))];
  if (colours.length) specs.push(['Цвет корпуса', colours.join(' или ')]);
  specs.push(['Единица', unit === 'упак' ? 'упаковка' : 'штука']);
  return specs;
}

export const categories: Category[] = catalog.sections.map(
  (section) => SECTIONS[section] ?? { slug: slugify(section), name: section, short: section, title: section, description: section, intro: '', about: '', uses: [], solutions: [] }
);

interface Edit { name?: string; summary?: string; description?: string[]; specs?: [string, string][]; image?: string }
interface Item { code: string; name: string; unit?: string; section: string; image?: string }
const hidden = new Set<string>(edits.hidden as string[]);
const overrides = edits.overrides as Record<string, Edit>;
const items: Item[] = [...(catalog.products as Item[]), ...(edits.extra as Item[])].filter((item) => !hidden.has(item.code));

const taken = new Set<string>();
export const products: Product[] = items.map((item) => {
  const edit = overrides[item.code] ?? {};
  const category = SECTIONS[item.section] ?? categories.find((c) => c.slug === item.section || c.name === item.section)!;
  const name = edit.name ?? cleanName(item.name);
  let slug = slugify(name);
  if (taken.has(slug)) slug = `${slug}-${slugify(item.code)}`;
  taken.add(slug);
  const specs = parseSpecs(name, item.code, item.unit ?? 'шт');
  // Specs written by hand replace a parsed row with the same label or are added before the unit row.
  for (const [label, value] of edit.specs ?? []) {
    const row = specs.find(([key]) => key === label);
    if (row) row[1] = value;
    else specs.splice(specs.length - 1, 0, [label, value]);
  }
  const pick = (label: string) => specs.find(([key]) => key === label)?.[1];
  const main = [pick('Мощность'), pick('Цветовая температура')?.replace(', три режима', ''), pick('Степень защиты'), pick('Номинальный ток')].filter(Boolean) as string[];
  const cct = /3CCT/i.test(name);
  const facts = [
    pick('Мощность') && `мощность ${pick('Мощность')}`,
    pick('Цветовая температура') && `цветовая температура ${pick('Цветовая температура')}`,
    pick('Степень защиты') && `степень защиты ${pick('Степень защиты')}`,
    pick('Размер') && `размер ${pick('Размер')}`,
    pick('Номинальный ток') && `номинальный ток ${pick('Номинальный ток')}`,
  ].filter(Boolean);
  const description = [`${name}. ${category.about}`];
  if (facts.length) description.push(`Основные параметры: ${facts.join(', ')}.`);
  if (cct) description.push('Функция 3CCT позволяет выбрать тёплый, нейтральный или холодный свет при монтаже.');
  return {
    slug,
    code: item.code,
    category: category.slug,
    name,
    unit: item.unit ?? 'шт',
    summary: edit.summary ?? (main.length ? main.join(', ') : category.short),
    description: edit.description ?? description,
    specs,
    cct,
    image: edit.image ?? item.image,
    uses: category.uses,
    solutions: category.solutions,
  };
});

// Circuit breakers share one picture per pole count in the price list.
for (const product of products) {
  if (product.image || product.category !== 'avtomaticheskie-vyklyuchateli') continue;
  const poles = product.name.match(/\b[1-4]P\b/)?.[0];
  product.image = products.find((p) => p.category === product.category && p.image && poles && p.name.includes(poles))?.image;
}

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug)!;
export const productsIn = (category: string) => products.filter((p) => p.category === category);
export const productByCode = (code: string) => products.find((p) => p.code === code)!;
export const productUrl = (p: Product) => href(`/catalog/${p.category}/${p.slug}/`);
export const categoryUrl = (c: Category) => href(`/catalog/${c.slug}/`);
/** Products with a picture first: used wherever only a few are shown. */
export const withPicturesFirst = (list: Product[]) => [...list].sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));
