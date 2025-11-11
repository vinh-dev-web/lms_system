import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import Cookies from 'js-cookie';
import type { Locale } from '@/config/i18n.config';

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      locale: (Cookies.get('NEXT_LOCALE') as Locale) || 'vi',
      setLocale: (locale) => {
        Cookies.set('NEXT_LOCALE', locale);
        set({ locale });
      },
    }),
    {
      name: 'locale-storage',
    }
  )
);