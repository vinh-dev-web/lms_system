import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeColor =
  | "blue"
  | "violet"
  | "green"
  | "orange"
  | "red"
  | "rose"
  | "slate";

interface ThemeState {
  color: ThemeColor;
  setColor: (color: ThemeColor) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      color: "blue",
      setColor: (color) => set({ color }),
    }),
    {
      name: "theme-storage",
    }
  )
);

export const themeColors: Record<ThemeColor, { name: string; class: string }> = {
  blue: { name: "Blue", class: "theme-blue" },
  violet: { name: "Violet", class: "theme-violet" },
  green: { name: "Green", class: "theme-green" },
  orange: { name: "Orange", class: "theme-orange" },
  red: { name: "Red", class: "theme-red" },
  rose: { name: "Rose", class: "theme-rose" },
  slate: { name: "Slate", class: "theme-slate" },
};