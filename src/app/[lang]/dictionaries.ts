import "server-only";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/types/types";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  "en-US": () =>
    import("../../dictionaries/en-US.json").then((module) => module.default),
  "pt-BR": () =>
    import("../../dictionaries/pt-BR.json").then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => dictionaries[locale]();
