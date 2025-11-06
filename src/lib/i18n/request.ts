import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { isValidLocale, type Locale } from './config';

export default getRequestConfig(async ({ locale }) => {
  if (!locale || !isValidLocale(locale)) notFound();

  return {
    locale: locale as Locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
