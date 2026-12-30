import type { Lang } from '@/lib/i18n';

export type Category = {
  id: string;
  name: Record<Lang, string>;
  /** Card colour, taken from the category photo, and its text. Contrast is checked by scripts/check-colors.mjs. */
  bg: string;
  fg: string;
};

const c = (id: string, en: string, ru: string, bg: string, fg: string): Category => ({
  id, name: { en, ru }, bg, fg,
});

export const CATEGORIES: Category[] = [
  c('space', 'Space', 'Космос', '#150A1C', '#F6EBFF'),
  c('physics', 'Physics', 'Физика', '#10131A', '#F2F6FA'),
  c('chemistry', 'Chemistry', 'Химия', '#F7D93B', '#2A2300'),
  c('math', 'Mathematics', 'Математика', '#0B2F9E', '#EEF3FF'),
  c('body', 'Human Body', 'Тело человека', '#6E0610', '#FFEDEA'),
  c('mind', 'Brain & Psychology', 'Мозг и психология', '#D9CFEA', '#28164A'),
  c('medicine', 'Medicine & Health', 'Медицина и здоровье', '#FFD9E6', '#470A24'),
  c('animals', 'Animals', 'Животные', '#4A3510', '#FFF2D4'),
  c('ocean', 'Ocean Life', 'Жизнь океана', '#141252', '#E6E9FF'),
  c('birds', 'Birds', 'Птицы', '#E3A936', '#2B1900'),
  c('insects', 'Insects & Spiders', 'Насекомые и пауки', '#1C5F5E', '#F0FFFB'),
  c('plants', 'Plants & Fungi', 'Растения и грибы', '#12301A', '#EAF7E2'),
  c('dinosaurs', 'Dinosaurs & Fossils', 'Динозавры и окаменелости', '#D9C7A3', '#2E2210'),
  c('earth', 'Earth & Geology', 'Земля и геология', '#8A3518', '#FFF0E4'),
  c('weather', 'Weather & Climate', 'Погода и климат', '#2B1B38', '#F5EAFC'),
  c('geography', 'Geography', 'География', '#14406B', '#EFF7FF'),
  c('sport', 'Sport', 'Спорт', '#9E2B25', '#FFF2EF'),
  c('art', 'Art', 'Искусство', '#F28A2E', '#2B1200'),
  c('music', 'Music', 'Музыка', '#1D2A3A', '#F3EFE8'),
  c('film', 'Film & TV', 'Кино и телевидение', '#2A0A0E', '#FFE8E0'),
  c('books', 'Books & Literature', 'Книги и литература', '#263238', '#F4ECDD'),
  c('language', 'Language & Words', 'Язык и слова', '#5C4326', '#FFF4E0'),
  c('food', 'Food & Drink', 'Еда и напитки', '#B3261A', '#FFF4EE'),
  c('architecture', 'Architecture', 'Архитектура', '#BFD4E8', '#12243A'),
  c('technology', 'Technology & Computers', 'Технологии и компьютеры', '#0E5A3C', '#E9FFF3'),
  c('inventions', 'Inventions & Engineering', 'Изобретения и инженерия', '#3C2415', '#FCEBD5'),
  c('transport', 'Cars, Trains & Planes', 'Машины, поезда и самолёты', '#B9E04A', '#18250A'),
  c('games', 'Video Games', 'Видеоигры', '#3B1A8F', '#F2ECFF'),
  c('money', 'Money & Economics', 'Деньги и экономика', '#17130A', '#F7DC8C'),
  c('fashion', 'Fashion & Design', 'Мода и дизайн', '#B9C8B4', '#1F2F22'),
  c('mythology', 'Mythology & Folklore', 'Мифы и фольклор', '#7A4A42', '#FFF1E8'),
  c('cultures', 'World Cultures', 'Культуры мира', '#C2410C', '#FFF7ED'),
];

export const CATEGORY_BY_ID: Record<string, Category> = Object.fromEntries(CATEGORIES.map((x) => [x.id, x]));
