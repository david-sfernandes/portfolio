"use client";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { EllipsisIcon, LanguagesIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { type Locale, otherLocale } from "@/lib/i18n";
import type { PropsWithDictionary } from "@/types/types";
import ThemeIcon from "../ui/theme-icon";

const itemClass =
  "rounded-xl px-2.5 py-2 pr-3.5 flex gap-4 hover:bg-foreground/10 data-focus:bg-foreground/10 w-full items-center";

export default function OptionNode({
  dictionary,
  selectedLanguage,
}: PropsWithDictionary & { selectedLanguage: Locale }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div className="fixed bottom-3 right-3.5 z-20">
      <Menu>
        <MenuButton
          aria-label={dictionary.options.label}
          className="border border-foreground/15 rounded-full size-8.5 bg-card-background flex md:hidden items-center justify-center"
        >
          <EllipsisIcon className="text-foreground/80 size-5" />
        </MenuButton>
        <MenuItems
          anchor="top end"
          className="border border-foreground/10 outline-0 rounded-2xl bg-card-background text-foreground font-sans gap-2 flex flex-col p-2 w-62.5 [--anchor-gap:0.5rem]"
        >
          <MenuItem>
            <button
              type="button"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className={itemClass}
            >
              <ThemeIcon className="size-4 text-foreground/60" />
              <p>{dictionary.options.theme}</p>
            </button>
          </MenuItem>
          <MenuItem>
            <a href={`/${otherLocale(selectedLanguage)}`} className={itemClass}>
              <LanguagesIcon className="size-4 text-foreground/60" />
              <p>{dictionary.options.language}</p>
              <p className="text-xs ml-auto">
                {dictionary.options.currentLanguage}
              </p>
            </a>
          </MenuItem>
        </MenuItems>
      </Menu>
    </div>
  );
}
