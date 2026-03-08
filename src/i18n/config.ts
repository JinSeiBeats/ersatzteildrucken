export const locales = ["de", "en", "nl"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "de";

export const localeNames: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
  nl: "Nederlands",
};

export const localeFlags: Record<Locale, string> = {
  de: "DE",
  en: "EN",
  nl: "NL",
};
