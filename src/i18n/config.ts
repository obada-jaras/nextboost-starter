import { arSA, enUS } from "@clerk/localizations";
export const locales = { ar: arSA, en: enUS };
export type Locale = keyof typeof locales;
export function parseLocale(value: unknown): Locale {
  return value === "en" ? "en" : "ar";
}
