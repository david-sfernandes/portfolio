"use client";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { MenuIcon, XIcon } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-client";
import { type MouseEvent, useState } from "react";
import { useActiveSection } from "@/hooks/use-active-section";
import type { Locale } from "@/lib/i18n";
import { sections } from "@/lib/site";
import type { PropsWithDictionary } from "@/types/types";
import { ButtonLink } from "../ui/button";
import { LanguageSwitch, Logo, ThemeButton } from "./header-controls";

export default function Header({
  dictionary,
  selectedLanguage,
}: PropsWithDictionary & { selectedLanguage: Locale }) {
  const { navigation, header } = dictionary;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sections);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Close the sheet first, then scroll (the dialog locks scrolling while open)
  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView();
      history.replaceState(null, "", `#${id}`);
    }, 320);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
      <div className="container-page">
        <div
          className={`flex items-center justify-between gap-4 rounded-full border p-1.5 transition-[background-color,border-color,box-shadow] duration-500 ease-out-soft ${
            scrolled
              ? "border-border bg-background/75 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.25)] backdrop-blur-xl"
              : "border-transparent"
          }`}
        >
          <Logo label={header.home} />

          <nav className="hidden md:block" aria-label={navigation.home}>
            <ul className="relative isolate flex items-center">
              {sections.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className="relative block px-4 py-2 text-sm text-muted transition-colors hover:text-foreground aria-[current=location]:text-foreground"
                  >
                    {active === id && (
                      <m.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                        transition={{
                          type: "spring",
                          bounce: 0,
                          duration: 0.5,
                        }}
                      />
                    )}
                    {navigation[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeButton label={header.toggleTheme} />
            <LanguageSwitch
              current={selectedLanguage}
              label={header.language}
            />
            <ButtonLink href="#contact" variant="primary" className="ml-1">
              {navigation.cta}
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={header.openMenu}
            className="grid size-10 place-items-center rounded-full border border-border bg-background/70 backdrop-blur md:hidden"
          >
            <MenuIcon className="size-4.5" />
          </button>
        </div>
      </div>

      {/* Mobile menu sheet */}
      <Dialog
        open={menuOpen}
        onClose={setMenuOpen}
        className="relative z-50 md:hidden"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-background/60 backdrop-blur-sm transition duration-300 data-closed:opacity-0"
        />
        <div className="fixed inset-x-0 top-0 p-3">
          <DialogPanel
            transition
            className="rounded-[1.75rem] border border-border bg-background p-2 shadow-2xl transition duration-300 ease-out-soft data-closed:-translate-y-3 data-closed:opacity-0"
          >
            <div className="flex items-center justify-between p-1.5">
              <Logo label={header.home} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={header.closeMenu}
                className="grid size-10 place-items-center rounded-full border border-border"
              >
                <XIcon className="size-4.5" />
              </button>
            </div>

            <nav className="px-3 pt-4 pb-6" aria-label={navigation.home}>
              <ul className="flex flex-col">
                {sections.map((id, i) => (
                  <li key={id} className="border-b border-border last:border-0">
                    <a
                      href={`#${id}`}
                      onClick={(e) => goTo(e, id)}
                      className="flex items-baseline gap-4 py-3.5 font-display text-3xl font-semibold tracking-tight"
                    >
                      <span className="font-sans text-xs font-medium text-muted tabular-nums">
                        0{i + 1}
                      </span>
                      {navigation[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center justify-between rounded-[1.25rem] bg-surface p-2">
              <ThemeButton label={header.theme} showLabel />
              <LanguageSwitch
                current={selectedLanguage}
                label={header.language}
              />
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </header>
  );
}
