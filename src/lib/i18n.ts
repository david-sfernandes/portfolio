/** Single source of truth for supported locales (safe to import anywhere). */
export const locales = ["pt-BR", "en-US"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt-BR";

export const hasLocale = (locale: string): locale is Locale =>
  (locales as readonly string[]).includes(locale);

/** The locale the language switcher points to. */
export const otherLocale = (locale: Locale): Locale =>
  locale === "pt-BR" ? "en-US" : "pt-BR";

/** Key used for the bilingual fields in src/data/*.json. */
export const contentKey = (locale: Locale): "pt" | "en" =>
  locale === "en-US" ? "en" : "pt";
