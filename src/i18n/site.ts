export const homePaths = { en: '/', ru: '/ru/' } as const;

export type Locale = keyof typeof homePaths;

export const homeCopy = {
  en: {
    name: 'Marina Lebedeva',
    heading: 'Engineering & AI',
    description: 'Professional portfolio in development.',
    languageNav: 'Language',
    switchTo: 'Русский',
    skip: 'Skip to content',
  },
  ru: {
    name: 'Marina Lebedeva',
    heading: 'Инженерия и ИИ',
    description: 'Профессиональное портфолио в разработке.',
    languageNav: 'Язык',
    switchTo: 'English',
    skip: 'Перейти к содержанию',
  },
} as const;

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'ru' : 'en';
}
