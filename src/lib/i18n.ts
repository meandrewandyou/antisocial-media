export type Lang = 'en' | 'ru';

const en = {
  bornToday: 'Born on this day', thisDay: 'On this day', startReading: 'Start reading',
  categories: 'Categories', saved: 'Saved', profile: 'Profile',
  everything: 'Everything', everythingSub: 'All categories, shuffled',
  next: 'Next', save: 'Save', undo: 'Undo last swipe', back: 'Back', remove: 'Remove from saved',
  doneTitle: 'All read', doneBody: 'You have seen every fact in {name}. Start over to read them again. Saved facts stay saved.',
  startOver: 'Start over', cancel: 'Cancel',
  resetOneTitle: 'Start {name} over?', resetOneBody: 'All its facts become unread again. Saved facts stay saved.',
  resetAllTitle: 'Start everything over?', resetAllBody: 'All facts in every category become unread again. Saved facts stay saved.',
  resetAll: 'Reset all progress',
  savedEmpty: 'Nothing saved yet', savedEmptyBody: 'Swipe a fact to the right and it will be kept here.',
  noneOnTitle: 'No categories are on', noneOnBody: 'Turn on at least one category for the mixed feed in Profile.',
  read: 'read', savedCount: 'saved', finished: 'finished',
  language: 'Language', theme: 'Theme', system: 'System', light: 'Light', dark: 'Dark',
  textSize: 'Text size', small: 'Small', medium: 'Medium', large: 'Large',
  haptics: 'Vibrate on swipe', mixed: 'Categories in the mixed feed',
  days: 'Days', daysTitle: 'On that day', daysSub: 'Pick a day to see who was born and what happened.', todayButton: 'Today',
  about: 'About', version: 'Version {v}',
  aboutLead: 'First step for those who can\'t control the thumb but want to quit social media.',
  aboutWhy: 'You still swipe, but what you get is noticeably heavier than the usual short video. It burns your doomscrolling energy much faster, so you put the phone down sooner. And you may do better on “Who Wants to Be a Millionaire”.',
  aboutFactsTitle: 'Are the facts true?', aboutFacts: 'They are checked at about the level of Wikipedia. Mistakes are still possible, so nobody promises that everything here is 100% true.',
  aboutPrivacyTitle: 'Privacy', aboutPrivacy: 'Everything works without the internet. No account, no ads, no tracking. The app sends nothing anywhere: your progress is kept on the phone.',
  aboutCreditsTitle: 'Photos and fonts', aboutCredits: 'The photos are in the public domain or CC0. The fonts are Fira Sans and Literata, under the SIL Open Font License.',
  sourceCode: 'Source code and updates', linkFailed: 'Could not open the browser. The address is {url}',
};
type Key = keyof typeof en;
const ru: Record<Key, string> = {
  bornToday: 'В этот день родились', thisDay: 'В этот день', startReading: 'Начать читать',
  categories: 'Категории', saved: 'Сохранённое', profile: 'Профиль',
  everything: 'Всё подряд', everythingSub: 'Все категории вперемешку',
  next: 'Дальше', save: 'Сохранить', undo: 'Отменить последний свайп', back: 'Назад', remove: 'Убрать из сохранённого',
  doneTitle: 'Всё прочитано', doneBody: 'Вы видели все факты: {name}. Начните заново, чтобы перечитать. Сохранённые факты останутся.',
  startOver: 'Начать заново', cancel: 'Отмена',
  resetOneTitle: 'Начать заново: {name}?', resetOneBody: 'Все факты категории снова станут непрочитанными. Сохранённые факты останутся.',
  resetAllTitle: 'Начать всё заново?', resetAllBody: 'Факты во всех категориях снова станут непрочитанными. Сохранённые факты останутся.',
  resetAll: 'Сбросить весь прогресс',
  savedEmpty: 'Пока ничего не сохранено', savedEmptyBody: 'Смахните факт вправо, и он появится здесь.',
  noneOnTitle: 'Все категории выключены', noneOnBody: 'Включите в профиле хотя бы одну категорию для общей ленты.',
  read: 'прочитано', savedCount: 'сохранено', finished: 'пройдено',
  language: 'Язык', theme: 'Тема', system: 'Системная', light: 'Светлая', dark: 'Тёмная',
  textSize: 'Размер текста', small: 'Мелкий', medium: 'Средний', large: 'Крупный',
  haptics: 'Вибрация при свайпе', mixed: 'Категории в общей ленте',
  days: 'Даты', daysTitle: 'Что было в этот день', daysSub: 'Выберите день и узнайте, кто родился и что произошло.', todayButton: 'Сегодня',
  about: 'О приложении', version: 'Версия {v}',
  aboutLead: 'Первый шаг для тех, кто не может совладать с большим пальцем, но хочет бросить соцсети.',
  aboutWhy: 'Вы по-прежнему свайпаете, но то, что вы получаете, заметно тяжелее обычных коротких видео. Запас сил на бесконечную ленту сгорает намного быстрее, и телефон вы откладываете раньше. А заодно растут шансы в «Кто хочет стать миллионером?».',
  aboutFactsTitle: 'Всё ли здесь правда?', aboutFacts: 'Факты проверены примерно на уровне Википедии. Ошибки всё же возможны, поэтому никто не обещает, что здесь всё верно на 100%.',
  aboutPrivacyTitle: 'Приватность', aboutPrivacy: 'Всё работает без интернета. Ни аккаунта, ни рекламы, ни слежки. Приложение ничего никуда не отправляет: прогресс хранится на телефоне.',
  aboutCreditsTitle: 'Фотографии и шрифты', aboutCredits: 'Фотографии находятся в общественном достоянии или под CC0. Шрифты Fira Sans и Literata распространяются по лицензии SIL Open Font License.',
  sourceCode: 'Исходный код и обновления', linkFailed: 'Не удалось открыть браузер. Адрес: {url}',
};
const dict = { en, ru };

export const translate = (lang: Lang, key: Key, vars?: Record<string, string>) =>
  Object.entries(vars ?? {}).reduce((s, [k, v]) => s.replace(`{${k}}`, v), dict[lang][key]);
export type TKey = Key;
