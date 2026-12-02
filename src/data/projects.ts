// Sample projects. EVERY ENTRY HERE IS INVENTED to show how the section looks.
// Replace them with real deliveries before the site goes live, then set `sample: false`.
// While `sample` is true the card shows an "образец" mark and the page stays out of search.

export interface Project {
  title: string;
  city: string;
  year: number;
  area: string;
  /** What was delivered: product slug from products.ts and quantity. */
  items: { product: string; qty: number }[];
  /** File name in src/assets/scenes without the size suffix, when a photo exists. */
  scene?: string;
  sample: boolean;
}

export const projects: Project[] = [
  {
    title: 'Офис ИТ-компании',
    city: 'Алматы',
    year: 2026,
    area: '1 200 м²',
    items: [
      { product: 'panel-595x1195-84w-3cct', qty: 140 },
      { product: 'avariynyy-svetilnik-vyhod', qty: 12 },
      { product: 'napolnyy-lyuchok-8-moduley', qty: 36 },
    ],
    scene: 'scene-01-office',
    sample: true,
  },
  {
    title: 'Входные группы жилого комплекса',
    city: 'Алматы',
    year: 2026,
    area: '6 подъездов',
    items: [
      { product: 'forma-round-white-30w-ip65', qty: 64 },
      { product: 'dku-led-optima-ip66', qty: 22 },
    ],
    scene: 'scene-02-entrance',
    sample: true,
  },
  {
    title: 'Подземный паркинг',
    city: 'Астана',
    year: 2025,
    area: '4 800 м²',
    items: [
      { product: 'dsp-led-tube-t8-2x18w-1200-ip65', qty: 260 },
      { product: 'forma-round-white-30w-ip65', qty: 40 },
    ],
    sample: true,
  },
  {
    title: 'Логистический склад',
    city: 'Алматинская область',
    year: 2025,
    area: '6 500 м²',
    items: [
      { product: 'skybay-150w', qty: 96 },
      { product: 'dsp-led-tube-t8-2x18w-1200-ip65', qty: 60 },
      { product: 'avariynyy-svetilnik-vyhod', qty: 18 },
    ],
    sample: true,
  },
  {
    title: 'Средняя школа',
    city: 'Шымкент',
    year: 2025,
    area: '3 200 м²',
    items: [
      { product: 'panel-595x1195-84w-3cct', qty: 320 },
      { product: 'forma-round-white-30w-ip65', qty: 85 },
      { product: 'avariynyy-svetilnik-vyhod', qty: 30 },
    ],
    sample: true,
  },
  {
    title: 'Территория производственной базы',
    city: 'Караганда',
    year: 2024,
    area: '2,4 га',
    items: [
      { product: 'dku-led-optima-ip66', qty: 48 },
      { product: 'fasadnyy-svetilnik', qty: 30 },
    ],
    sample: true,
  },
];

export const hasSamples = projects.some((p) => p.sample);
