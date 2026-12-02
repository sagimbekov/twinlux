// Catalog data. One entry per product; pages, cards, the sitemap and structured data are generated from it.
// Specs listed here are only the ones confirmed by the public Twinlux listing. Add the rest from the datasheets.

import { href } from './site';

export interface Category {
  slug: string;
  name: string;
  /** Short name for menus and breadcrumbs. */
  short: string;
  title: string;
  description: string;
  intro: string;
}

export interface Product {
  slug: string;
  category: string;
  name: string;
  /** One line under the name on cards. */
  summary: string;
  description: string[];
  specs: [string, string][];
  /** Price in tenge. Leave undefined to show "цена по запросу". */
  price?: number;
  /** Has selectable colour temperature. */
  cct?: boolean;
  /** File name in src/assets/scenes without the size suffix, when a scene photo exists. */
  scene?: string;
  sceneAlt?: string;
  /** Placeholder drawing in public/img/products. */
  placeholder: string;
  uses: string[];
  /** Slugs of solution pages this product belongs to. */
  solutions: string[];
}

export const categories: Category[] = [
  {
    slug: 'led-paneli',
    name: 'Светодиодные панели',
    short: 'LED-панели',
    title: 'Светодиодные панели оптом в Алматы',
    description: 'Светодиодные панели Twinlux для офисов, школ и магазинов. Оптовые поставки по Казахстану, подбор под проект.',
    intro: 'Панели дают ровный свет без бликов и встают в стандартный подвесной потолок. Их выбирают для офисов, учебных классов и торговых залов.',
  },
  {
    slug: 'germetichnye-svetilniki',
    name: 'Герметичные светильники IP65',
    short: 'Герметичные IP65',
    title: 'Герметичные светильники IP65 оптом в Алматы',
    description: 'Пылевлагозащищённые светильники Twinlux со степенью защиты IP65 для паркингов, складов, входных групп и влажных помещений.',
    intro: 'Корпус со степенью защиты IP65 не пропускает пыль и струи воды. Такие светильники ставят в паркингах, на складах, в подъездах и влажных помещениях.',
  },
  {
    slug: 'promyshlennye-svetilniki',
    name: 'Промышленные светильники',
    short: 'Промышленные',
    title: 'Промышленные светодиодные светильники для складов и цехов',
    description: 'Промышленные светильники Twinlux для высоких пролётов: склады, производственные цеха, логистические центры. Поставки по Казахстану.',
    intro: 'Светильники для высоких потолков дают много света с одной точки подвеса. Их используют на складах, в цехах и спортивных залах.',
  },
  {
    slug: 'ulichnye-svetilniki',
    name: 'Уличные светильники',
    short: 'Уличные',
    title: 'Уличные светодиодные светильники ДКУ оптом',
    description: 'Консольные уличные светильники Twinlux для дорог, дворов и территорий предприятий. Степень защиты IP66.',
    intro: 'Консольные светильники ставят на опоры вдоль дорог, во дворах и на территориях предприятий. Корпус рассчитан на дождь, пыль и перепады температуры.',
  },
  {
    slug: 'avariynye-svetilniki',
    name: 'Аварийные светильники',
    short: 'Аварийные',
    title: 'Аварийные светильники и указатели выхода',
    description: 'Аварийные светодиодные светильники и указатели выхода Twinlux с надписями на казахском, русском и английском языках.',
    intro: 'Указатели выхода показывают путь эвакуации, когда основное освещение отключено. Надписи выполнены на трёх языках.',
  },
  {
    slug: 'fasadnye-svetilniki',
    name: 'Фасадные светильники',
    short: 'Фасадные',
    title: 'Фасадные светильники для архитектурной подсветки',
    description: 'Настенные фасадные светильники Twinlux для подсветки зданий, входных групп и колонн.',
    intro: 'Настенные светильники подчёркивают архитектуру здания и освещают проходы вдоль стен.',
  },
  {
    slug: 'elektroustanovochnye-izdeliya',
    name: 'Электроустановочные изделия',
    short: 'Электроустановка',
    title: 'Напольные лючки и электроустановочные изделия',
    description: 'Напольные лючки Twinlux для офисов, переговорных и торговых залов: розетки и слаботочные разъёмы в полу.',
    intro: 'Напольные лючки выводят розетки и сетевые разъёмы туда, где до стены далеко: в центр переговорной, open space или торгового зала.',
  },
];

export const products: Product[] = [
  {
    slug: 'panel-595x1195-84w-3cct',
    category: 'led-paneli',
    name: 'Светодиодная панель 595×1195 84W 3CCT',
    summary: '84 Вт, три цветовые температуры',
    description: [
      'Светодиодная панель Twinlux 595×1195 мм мощностью 84 Вт подходит для основного освещения офисных, коммерческих и общественных помещений.',
      'Панель поддерживает функцию 3CCT: цветовую температуру выбирают при монтаже, поэтому одна модель закрывает помещения с разными требованиями к свету.',
    ],
    specs: [
      ['Мощность', '84 Вт'],
      ['Размер', '595 × 1195 мм'],
      ['Цветовая температура', '3CCT, три режима'],
      ['Тип', 'Панель для подвесного потолка'],
    ],
    price: 29500,
    cct: true,
    scene: 'scene-01-office',
    sceneAlt: 'Светодиодная панель Twinlux в потолке офиса',
    placeholder: 'panel-595x1195-84w.svg',
    uses: ['Офисы', 'Учебные классы', 'Торговые залы', 'Общественные помещения'],
    solutions: ['ofis', 'shkola-i-detskiy-sad'],
  },
  {
    slug: 'forma-round-white-30w-ip65',
    category: 'germetichnye-svetilniki',
    name: 'Светильник LED FORMA ROUND WHITE 30W 3CCT IP65',
    summary: '30 Вт, IP65, три цветовые температуры',
    description: [
      'Светодиодный светильник Twinlux FORMA ROUND WHITE мощностью 30 Вт подходит для внутреннего и наружного освещения.',
      'Круглый белый корпус лаконичной формы и степень защиты IP65 позволяют ставить светильник в помещениях с повышенной влажностью и пылью.',
    ],
    specs: [
      ['Мощность', '30 Вт'],
      ['Степень защиты', 'IP65'],
      ['Цветовая температура', '3CCT, три режима'],
      ['Форма и цвет', 'Круглый, белый'],
    ],
    price: 6000,
    cct: true,
    scene: 'scene-02-entrance',
    sceneAlt: 'Круглый светильник Twinlux FORMA ROUND на потолке входной группы',
    placeholder: 'forma-round-30w-ip65.svg',
    uses: ['Входные группы', 'Подъезды и коридоры', 'Влажные помещения', 'Навесы'],
    solutions: ['parking', 'sportzal-i-basseyn', 'shkola-i-detskiy-sad'],
  },
  {
    slug: 'dsp-led-tube-t8-2x18w-1200-ip65',
    category: 'germetichnye-svetilniki',
    name: 'Светильник ДСП LED tube T8 2×18W 1200 мм IP65',
    summary: 'Под две лампы T8 по 18 Вт, IP65',
    description: [
      'Светильник ДСП под LED tube T8 2×18W длиной 1200 мм — надёжное решение для освещения производственных, складских, торговых и общественных помещений.',
      'Конструкция рассчитана на две светодиодные трубчатые лампы T8 мощностью по 18 Вт. Корпус со степенью защиты IP65 защищает лампы от пыли и влаги.',
    ],
    specs: [
      ['Лампы', '2 × LED tube T8, 18 Вт'],
      ['Длина', '1200 мм'],
      ['Степень защиты', 'IP65'],
      ['Тип', 'Линейный, накладной'],
    ],
    price: 4710,
    placeholder: 'dsp-t8-2x18w-1200-ip65.svg',
    uses: ['Паркинги', 'Склады', 'Производственные помещения', 'Технические помещения'],
    solutions: ['parking', 'sklad-i-proizvodstvo'],
  },
  {
    slug: 'skybay-150w',
    category: 'promyshlennye-svetilniki',
    name: 'Промышленный светильник Skybay 150W',
    summary: '150 Вт, 4000 K, IP65',
    description: [
      'Подвесной светильник Twinlux Skybay мощностью 150 Вт предназначен для помещений с высокими потолками.',
      'Нейтральный свет 4000 K и корпус со степенью защиты IP65 подходят для складов и производственных цехов.',
    ],
    specs: [
      ['Мощность', '150 Вт'],
      ['Цветовая температура', '4000 K'],
      ['Степень защиты', 'IP65'],
      ['Монтаж', 'Подвесной'],
    ],
    placeholder: 'skybay-150w.svg',
    uses: ['Склады', 'Производственные цеха', 'Логистические центры', 'Спортивные залы'],
    solutions: ['sklad-i-proizvodstvo', 'sportzal-i-basseyn'],
  },
  {
    slug: 'dku-led-optima-ip66',
    category: 'ulichnye-svetilniki',
    name: 'Светильник уличный ДКУ LED OPTIMA IP66',
    summary: '5000 K, IP66, консольный',
    description: [
      'Консольный уличный светильник Twinlux ДКУ LED OPTIMA ставят на опоры вдоль дорог, во дворах и на территориях предприятий.',
      'Свет 5000 K хорошо различим в темноте, а степень защиты IP66 позволяет светильнику работать под дождём и в пыли.',
    ],
    specs: [
      ['Цветовая температура', '5000 K'],
      ['Степень защиты', 'IP66'],
      ['Монтаж', 'Консольный, на опору'],
    ],
    placeholder: 'dku-optima-street.svg',
    uses: ['Улицы и дороги', 'Дворы', 'Территории предприятий', 'Парковки'],
    solutions: ['ulitsa-i-territoriya', 'parking'],
  },
  {
    slug: 'avariynyy-svetilnik-vyhod',
    category: 'avariynye-svetilniki',
    name: 'Светильник аварийный LED «Выход»',
    summary: 'Указатель ШЫҒУ / ВЫХОД / EXIT',
    description: [
      'Аварийный светодиодный указатель Twinlux показывает путь эвакуации при отключении основного освещения.',
      'Надпись выполнена на казахском, русском и английском языках: ШЫҒУ, ВЫХОД, EXIT.',
    ],
    specs: [
      ['Надпись', 'ШЫҒУ / ВЫХОД / EXIT'],
      ['Тип', 'Аварийный указатель'],
      ['Источник света', 'Светодиодный'],
    ],
    placeholder: 'emergency-exit-led.svg',
    uses: ['Офисы', 'Школы', 'Торговые центры', 'Склады'],
    solutions: ['ofis', 'shkola-i-detskiy-sad', 'sklad-i-proizvodstvo'],
  },
  {
    slug: 'fasadnyy-svetilnik',
    category: 'fasadnye-svetilniki',
    name: 'Фасадный светильник',
    summary: 'Настенный, для подсветки фасадов',
    description: [
      'Настенный фасадный светильник Twinlux используют для подсветки стен, входных групп и колонн.',
    ],
    specs: [['Монтаж', 'Настенный'], ['Назначение', 'Подсветка фасадов']],
    placeholder: 'facade-up-down.svg',
    uses: ['Фасады зданий', 'Входные группы', 'Колонны и пилоны'],
    solutions: ['ulitsa-i-territoriya'],
  },
  {
    slug: 'napolnyy-lyuchok-8-moduley',
    category: 'elektroustanovochnye-izdeliya',
    name: 'Напольный лючок на 8 модулей',
    summary: '8 модулей, розетки в полу',
    description: [
      'Напольный лючок Twinlux на 8 модулей выводит розетки и слаботочные разъёмы в пол там, где до стены далеко.',
      'Лючки ставят в офисах открытой планировки, переговорных и торговых залах.',
    ],
    specs: [['Количество модулей', '8'], ['Монтаж', 'В пол']],
    placeholder: 'floor-box-8-modules.svg',
    uses: ['Open space', 'Переговорные', 'Торговые залы', 'Конференц-залы'],
    solutions: ['ofis'],
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug)!;
export const productsIn = (category: string) => products.filter((p) => p.category === category);
export const productUrl = (p: Product) => href(`/catalog/${p.category}/${p.slug}/`);
export const categoryUrl = (c: Category) => href(`/catalog/${c.slug}/`);
