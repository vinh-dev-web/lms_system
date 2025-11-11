import { defineRouting } from 'next-intl/routing';

export type Locale = 'en' | 'vi';

export const locales: Locale[] = ['en', 'vi'];
export const defaultLocale: Locale = 'vi';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'as-needed'
});

export const localeNames: Record<Locale, string> = {
  en: 'English',
  vi: 'Tiếng Việt'
};

export const localeFlags: Record<Locale, string> = {
  en: '🇬🇧',
  vi: '🇻🇳'
};

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}