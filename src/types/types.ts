export type Project = {
  id: string;
  name: {
    pt: string;
    en: string;
  };
  description: {
    pt: string;
    en: string;
  };
  tech_list: string[];
  url: string;
  repository_url: string;
  image_url: string;
};

import type ptBR from "@/dictionaries/pt-BR.json";

/** Shape of a locale dictionary, inferred from the pt-BR source of truth. */
export type Dictionary = typeof ptBR;

export type PropsWithDictionary = { dictionary: Dictionary };
