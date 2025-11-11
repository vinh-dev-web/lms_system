import { getRequestConfig } from 'next-intl/server';
import { isValidLocale, type Locale } from './config';

export default getRequestConfig(async ({ locale }) => {
  const safeLocale = locale && isValidLocale(locale) ? locale : 'vi';

  return {
    locale: safeLocale as Locale,
    messages: (await import(`../../messages/${safeLocale}.json`)).default,
  };
});
