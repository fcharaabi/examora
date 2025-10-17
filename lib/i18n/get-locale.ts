import { cookies, headers } from 'next/headers';
import { defaultLocale, locales, type AppLocale } from './config';

export async function detectLocale(): Promise<AppLocale> {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get('examora-locale')?.value as AppLocale | undefined;
  if (cookieLocale && locales.includes(cookieLocale)) {
    return cookieLocale;
  }

  const headerStore = await headers();
  const acceptLanguage = headerStore.get('accept-language');
  if (acceptLanguage) {
    const pref = acceptLanguage.split(',')[0]?.split('-')[0];
    if (pref && locales.includes(pref as AppLocale)) {
      return pref as AppLocale;
    }
  }

  return defaultLocale;
}
