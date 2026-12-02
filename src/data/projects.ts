// Sample projects. EVERY ENTRY HERE IS INVENTED to show how the section looks.
// Replace them with real deliveries before the site goes live, then set `sample: false`.
// While `sample` is true the card shows an "образец" mark and the page stays out of search.

export interface Project {
  title: string;
  city: string;
  year: number;
  area: string;
  /** What was delivered: product code from the price list and quantity. */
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
      { product: '007-05-84346', qty: 140 },
      { product: '099-15-0011', qty: 12 },
      { product: '350-04-0002', qty: 36 },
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
      { product: '053-03-30346', qty: 64 },
      { product: '140-03-6050', qty: 22 },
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
      { product: '050-02-21200', qty: 260 },
      { product: '053-03-30346', qty: 40 },
    ],
    sample: true,
  },
  {
    title: 'Логистический склад',
    city: 'Алматинская область',
    year: 2025,
    area: '6 500 м²',
    items: [
      { product: '130-05-15040', qty: 96 },
      { product: '050-02-21200', qty: 60 },
      { product: '099-15-0011', qty: 18 },
    ],
    sample: true,
  },
  {
    title: 'Средняя школа',
    city: 'Шымкент',
    year: 2025,
    area: '3 200 м²',
    items: [
      { product: '007-05-84346', qty: 320 },
      { product: '053-03-30346', qty: 85 },
      { product: '099-15-0011', qty: 30 },
    ],
    sample: true,
  },
  {
    title: 'Территория производственной базы',
    city: 'Караганда',
    year: 2024,
    area: '2,4 га',
    items: [
      { product: '140-03-6050', qty: 48 },
      { product: '110-05-0001', qty: 30 },
    ],
    sample: true,
  },
];

export const hasSamples = projects.some((p) => p.sample);
