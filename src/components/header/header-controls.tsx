"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { type Locale, locales } from "@/lib/i18n";
import ThemeIcon from "../ui/theme-icon";

export function ThemeButton({
  label,
  showLabel = false,
  className = "",
}: {
  label: string;
  showLabel?: boolean;
  className?: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={showLabel ? undefined : label}
      title={label}
      className={`inline-flex items-center gap-2.5 rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground ${showLabel ? "px-3 py-2" : "size-9 justify-center"} ${className}`}
    >
      <ThemeIcon className="size-4.5" />
      {showLabel && <span className="text-sm">{label}</span>}
    </button>
  );
}

/** Segmented PT | EN switch; each option links to its locale. */
export function LanguageSwitch({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  return (
    <nav
      aria-label={label}
      className="flex rounded-full border border-border p-0.5 text-xs font-semibold"
    >
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}`}
          hrefLang={locale}
          aria-current={locale === current ? "page" : undefined}
          className="rounded-full px-2.5 py-1 text-muted transition-colors hover:text-foreground aria-[current=page]:bg-foreground aria-[current=page]:text-background"
        >
          {locale.slice(0, 2).toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}

export function Logo({ label }: { label: string }) {
  return (
    <a
      href="#home"
      aria-label={label}
      className="flex items-center gap-2.5 rounded-full pl-1"
    >
      <span className="grid size-8 place-items-center rounded-full bg-foreground font-display text-[0.7rem] font-bold tracking-tight text-background">
        DF
      </span>
      <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
        David Fernandes
      </span>
    </a>
  );
}
