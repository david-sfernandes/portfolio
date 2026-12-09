"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { type Locale, otherLocale } from "@/lib/i18n";
import type { PropsWithDictionary } from "@/types/types";
import ThemeIcon from "../ui/theme-icon";

export default function Header({
  dictionary,
  selectedLanguage,
}: PropsWithDictionary & { selectedLanguage: Locale }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header>
      <nav>
        <a href="#home">{dictionary.navigation.home}</a>
        <a href="#about">{dictionary.navigation.about}</a>
        <a href="#projects">{dictionary.navigation.projects}</a>
        <a href="#contact">{dictionary.navigation.contact}</a>
      </nav>

      <div className="left-side">
        <button
          type="button"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="theme-btn"
          aria-label={dictionary.header.toggleTheme}
          title={dictionary.header.toggleTheme}
        >
          <ThemeIcon className="size-6" />
        </button>
        <Link
          className="language-options"
          href={`/${otherLocale(selectedLanguage)}`}
          aria-label={dictionary.header.switchLanguage}
          title={dictionary.header.switchLanguage}
        >
          <span
            className={`rounded-l-full ${selectedLanguage === "pt-BR" ? "active" : ""}`}
          >
            PT
          </span>
          <span
            className={`rounded-r-full ${selectedLanguage === "en-US" ? "active" : ""}`}
          >
            EN
          </span>
        </Link>
      </div>
    </header>
  );
}
