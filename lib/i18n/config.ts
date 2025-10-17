export const defaultLocale = 'en';

export const locales = ['en', 'fr'] as const;

export type AppLocale = (typeof locales)[number];

export async function loadMessages(locale: AppLocale) {
  switch (locale) {
    case 'fr':
      return (await import('@/messages/fr.json')).default;
    case 'en':
    default:
      return (await import('@/messages/en.json')).default;
  }
}
