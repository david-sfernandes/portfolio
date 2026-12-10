import { ArrowUpRightIcon, MailIcon } from "lucide-react";
import { site } from "@/lib/site";
import type { PropsWithDictionary } from "@/types/types";
import { Reveal } from "../motion/reveal";
import { GitHubIcon, LinkedInIcon } from "../ui/brand-icons";
import Emphasis from "../ui/emphasis";
import Eyebrow from "../ui/eyebrow";
import ContactForm from "./contact-form";
import RotatingBadge from "./rotating-badge";

export default function Contact({ dictionary }: PropsWithDictionary) {
  const { contact } = dictionary;

  const links = [
    {
      label: "LinkedIn",
      handle: "in/david-sfernandes",
      href: site.links.linkedin,
      icon: <LinkedInIcon className="size-4" />,
    },
    {
      label: "GitHub",
      handle: "@david-sfernandes",
      href: site.links.github,
      icon: <GitHubIcon className="size-4" />,
    },
    {
      label: "E-mail",
      handle: site.email,
      href: `mailto:${site.email}`,
      icon: <MailIcon className="size-4" />,
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container-page">
        <Reveal>
          {/* Always dark, whatever the page theme: data-theme scopes the tokens */}
          <div
            data-theme="dark"
            className="relative isolate overflow-hidden rounded-4xl border border-border bg-background p-6 text-foreground sm:p-10 md:rounded-[2.5rem] lg:p-16"
          >
            <div aria-hidden className="absolute inset-0 -z-10">
              <div className="absolute -top-40 -left-32 size-136 rounded-full bg-glow/15 blur-[130px]" />
              <div className="absolute -right-40 -bottom-48 size-120 rounded-full bg-glow/15 opacity-50 blur-[130px]" />
            </div>

            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div className="flex flex-col gap-7">
                <Eyebrow>{contact.eyebrow}</Eyebrow>
                <h2 className="font-display text-5xl/[0.98] font-semibold tracking-[-0.045em] md:text-6xl/[0.98] lg:text-7xl/[0.95]">
                  <Emphasis>{contact.title}</Emphasis>
                </h2>
                <p className="max-w-md text-base/relaxed text-muted">
                  {contact.description}
                </p>

                <ul className="mt-2 border-t border-border">
                  {links.map((link) => (
                    <li key={link.label} className="border-b border-border">
                      <a
                        href={link.href}
                        target={
                          link.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel="noreferrer"
                        className="group flex items-center gap-4 py-4"
                      >
                        <span className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors group-hover:border-accent group-hover:text-accent">
                          {link.icon}
                        </span>
                        <span className="text-sm font-medium">
                          {link.label}
                        </span>
                        <span className="ml-auto truncate text-sm text-muted">
                          {link.handle}
                        </span>
                        <ArrowUpRightIcon
                          className="size-4 shrink-0 text-muted transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden
                        />
                      </a>
                    </li>
                  ))}
                </ul>

                <RotatingBadge
                  text={contact.badge}
                  className="mt-auto hidden"
                />
              </div>

              <ContactForm labels={contact.form} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
