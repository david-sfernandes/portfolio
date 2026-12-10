import { ArrowUpIcon } from "lucide-react";
import { sections, site } from "@/lib/site";
import type { PropsWithDictionary } from "@/types/types";
import { Reveal } from "../motion/reveal";

export default function Footer({ dictionary }: PropsWithDictionary) {
  const { footer, navigation } = dictionary;
  const social = [
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "GitHub", href: site.links.github },
    { label: "E-mail", href: `mailto:${site.email}` },
  ];
  const linkClass =
    "text-sm text-muted transition-colors hover:text-foreground";

  return (
    <footer className="overflow-hidden pt-16 md:pt-24">
      <div className="container-page flex flex-col gap-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="flex max-w-sm flex-col gap-4 sm:col-span-2 md:col-span-1">
            <p className="font-display text-lg font-semibold tracking-tight">
              {site.name}
            </p>
            <p className="text-sm/relaxed text-muted">{footer.tagline}</p>
            <a
              href={`mailto:${site.email}`}
              className="w-fit text-sm font-medium underline decoration-accent decoration-2 underline-offset-4"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label={footer.navigation} className="flex flex-col gap-3">
            <p className="text-xs font-medium tracking-[0.2em] text-muted uppercase">
              {footer.navigation}
            </p>
            {sections.map((id) => (
              <a key={id} href={`#${id}`} className={linkClass}>
                {navigation[id]}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium tracking-[0.2em] text-muted uppercase">
              {footer.social}
            </p>
            {social.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className={linkClass}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Giant wordmark, sized to the container width */}
        <Reveal className="@container">
          <p
            aria-hidden
            className="font-display text-[15.2cqw] leading-[0.8] font-semibold tracking-[-0.065em] whitespace-nowrap select-none"
          >
            David{" "}
            <span className="bg-gradient-to-r from-accent to-[oklch(0.82_0.14_78)] bg-clip-text pr-[0.04em] text-transparent">
              Fernandes
            </span>
          </p>
        </Reveal>

        <div className="flex flex-col gap-3 border-t border-border py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <p>{footer.builtWith}</p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
          >
            {footer.backToTop}
            <ArrowUpIcon className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
