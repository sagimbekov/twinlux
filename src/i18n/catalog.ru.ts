// Слова для страниц товаров на русском: названия характеристик, единицы, фразы описания.
// Те же слова на казахском в catalog.kk.ts, на английском в catalog.en.ts.
// Русские тексты разделов каталога лежат в SECTIONS в src/data/products.ts.

/** Texts of one catalog section. */
export interface SectionText {
  name: string;
  short: string;
  title: string;
  description: string;
  intro: string;
  about: string;
  uses: string[];
}

/** A rule for product names: a Russian phrase (or a pattern) and what to write instead. `$1` is the first bracket of the pattern. */
export type NameRule = [string | RegExp, string];

const ru = {
  // Названия строк в таблице характеристик.
  spec: {
    code: 'Код',
    power: 'Мощность',
    cct: 'Цветовая температура',
    ip: 'Степень защиты',
    size: 'Размер',
    length: 'Длина',
    voltage: 'Напряжение',
    poles: 'Число полюсов',
    current: 'Номинальный ток',
    breaking: 'Отключающая способность',
    leak: 'Ток утечки',
    sensor: 'Датчик',
    autonomy: 'Автономная работа',
    colour: 'Цвет корпуса',
    unit: 'Единица',
  },
  unit: { w: 'Вт', mm: 'мм', v: 'В', a: 'А', ka: 'кА', ma: 'мА', h: 'ч' },
  value: {
    threeModes: '3CCT, три режима',
    diameter: 'диаметр {d} мм',
    diameterHeight: 'диаметр {d} мм, высота {h} мм',
    motion: 'Датчик движения',
    microwave: 'Микроволновый датчик',
    or: ' или ',
    pack: 'упаковка',
    piece: 'штука',
  },
  colour: { white: 'белый', black: 'чёрный', grey: 'серый' },
  // Автоматическое описание товара.
  text: {
    params: 'Основные параметры: {facts}.',
    power: 'мощность {v}',
    cct: 'цветовая температура {v}',
    ip: 'степень защиты {v}',
    size: 'размер {v}',
    current: 'номинальный ток {v}',
    cctNote: 'Функция 3CCT позволяет выбрать тёплый, нейтральный или холодный свет при монтаже.',
  },
  // На русском названия товаров и тексты разделов берутся как есть.
  names: [] as NameRule[],
  sections: {} as Record<string, SectionText>,
};

export type CatalogWords = typeof ru;
export default ru;
