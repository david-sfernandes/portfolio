import type ptBR from "@/dictionaries/pt-BR.json";

type Localized = { pt: string; en: string };

export type Project = {
  id: string;
  name: Localized;
  summary: Localized;
  description: Localized;
  category: Localized;
  year: string;
  /** "live" = published, "soon" = still in development */
  status: "live" | "soon" | (string & {});
  featured: boolean;
  tech_list: string[];
  url: string;
  repository_url: string;
  image_url: string;
};

export type TechCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "data"
  | "devops"
  | "tools";

export type Tech = {
  name: string;
  image: string;
  category: TechCategory | (string & {});
  /** Monochrome logo that must be inverted on the dark theme */
  mono?: boolean;
};

/** Shape of a locale dictionary, inferred from the pt-BR source of truth. */
export type Dictionary = typeof ptBR;

export type PropsWithDictionary = { dictionary: Dictionary };
