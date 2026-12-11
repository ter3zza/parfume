import importedProducts from './importedCatalog.json';
import { PerfumeProduct, PhoneLine, ScentFamily, StoreLocation } from '../types/perfume';

export const FREE_DELIVERY_THRESHOLD_BYN = 120;
export const STANDARD_MINSK_DELIVERY_BYN = 8;

export const SCENT_FAMILY_FILTERS: {
  id: ScentFamily;
  title: string;
  hint: string;
}[] = [
  { id: 'all', title: 'Все настроения', hint: 'Весь парфюмерный каталог' },
  { id: 'floral', title: 'Цветочные', hint: 'Роза · Жасмин · Пион' },
  { id: 'fresh', title: 'Свежие и цитрус', hint: 'Бергамот · Лимон · Морская соль' },
  { id: 'woody', title: 'Древесные и кожа', hint: 'Кедр · Ветивер · Кожа' },
  { id: 'oriental', title: 'Амбра и пряности', hint: 'Шафран · Уд · Амбра' },
  { id: 'gourmand', title: 'Сладкие и гурманика', hint: 'Ваниль · Вишня · Кофе' },
];

export const POPULAR_NOTES: { id: string; label: string; keyword: string }[] = [
  { id: 'bergamot', label: 'Бергамот', keyword: 'бергамот' },
  { id: 'rose', label: 'Роза', keyword: 'роз' },
  { id: 'jasmine', label: 'Жасмин', keyword: 'жасмин' },
  { id: 'vanilla', label: 'Ваниль', keyword: 'ваниль' },
  { id: 'cedar', label: 'Кедр', keyword: 'кедр' },
  { id: 'oud', label: 'Уд', keyword: 'уд' },
  { id: 'saffron', label: 'Шафран', keyword: 'шафран' },
  { id: 'amber', label: 'Амбра', keyword: 'амбр' },
  { id: 'leather', label: 'Кожа', keyword: 'кож' },
  { id: 'musk', label: 'Мускус', keyword: 'мускус' },
  { id: 'coffee', label: 'Кофе и какао', keyword: 'кофе' },
  { id: 'cherry', label: 'Вишня и фрукты', keyword: 'вишн' },
];

export const PERFUME_CATALOG: PerfumeProduct[] = importedProducts as PerfumeProduct[];

export const BRAND_LIST: string[] = Array.from(
  new Set(PERFUME_CATALOG.map((p) => p.brand))
).sort((a, b) => a.localeCompare(b));

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'tuchinsky',
    title: 'Шоурум и пункт самовывоза',
    address: 'г. Минск, пер. Тучинский, 2А',
    landmark: 'Ориентир — ул. Кальварийская, 20 · ст. м. «Молодёжная»',
    hours: 'Пн–Пт 9:00–20:00 · Сб–Вс 10:00–20:00',
  },
  {
    id: 'dana-mall',
    title: 'Остров в ТЦ «Дана Молл»',
    address: 'г. Минск, ул. Петра Мстиславца, 11, 2-й этаж',
    landmark: 'ст. м. «Восток»',
    hours: 'Ежедневно 10:00–22:00',
    phone: '+375 (44) 750-10-10',
  },
];

export const PHONE_LINES: PhoneLine[] = [
  { operator: 'МТС', number: '+375 (33) 636-29-58', href: 'tel:+375336362958' },
  { operator: 'A1', number: '+375 (29) 106-66-80', href: 'tel:+375291066680' },
  { operator: 'life:)', number: '+375 (25) 948-75-47', href: 'tel:+375259487547' },
  { operator: 'Дана Молл (A1)', number: '+375 (44) 750-10-10', href: 'tel:+375447501010' },
  { operator: 'Городской', number: '+375 (17) 278-04-21', href: 'tel:+375172780421' },
];
