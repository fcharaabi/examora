import {getRequestConfig} from 'next-intl/server';
import {defaultLocale, locales, type AppLocale} from './lib/i18n/config';

export default getRequestConfig(async ({locale}) => {
  const normalizedLocale = locales.includes(locale as AppLocale) ? (locale as AppLocale) : defaultLocale;

  switch (normalizedLocale) {
    case 'fr':
      return {
        locale: normalizedLocale,
        messages: (await import('./messages/fr.json')).default
      };
    case 'en':
    default:
      return {
        locale: normalizedLocale,
        messages: (await import('./messages/en.json')).default
      };
  }
});
