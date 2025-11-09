import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Locale, localeNames } from "@/config/i18n.config";
import Cookies from "js-cookie";

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      locale: "vi",
      setLocale: (locale) => {
        Cookies.set("NEXT_LOCALE", locale, { expires: 365 });
        set({ locale });
        window.location.reload();
      },
    }),
    {
      name: "locale-storage",
    }
  )
);