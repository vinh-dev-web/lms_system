import type { Locale } from '@/config/i18n.config';
import vi from '@/messages/vi.json';
import en from '@/messages/en.json';

const messages: Record<Locale, any> = { vi, en };

export function getTranslation(locale: Locale, key: string): string {
  return messages[locale]?.[key] || key;
}