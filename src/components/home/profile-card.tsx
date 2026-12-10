import { MapPinIcon } from "lucide-react";
import * as m from "motion/react-client";
import Image from "next/image";
import { site } from "@/lib/site";
import type { PropsWithDictionary } from "@/types/types";
import { EASE_OUT } from "../motion/reveal";
import { GitHubIcon, LinkedInIcon } from "../ui/brand-icons";

/** Hero "developer card": avatar, role and a small styled code window. */
export default function ProfileCard({ dictionary }: PropsWithDictionary) {
  const { home } = dictionary;

  const lines: [string, string][] = [
    ["role", home.role],
    ["stack", "Next.js · Node.js · Python"],
    ["location", home.location],
  ];

  return (
    <m.div
      initial={{ opacity: 0, y: 32, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1.1, delay: 0.35, ease: EASE_OUT }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-[3rem] opacity-70 blur-3xl"
      />

      <div className="rounded-[1.75rem] border border-border bg-surface/80 p-2 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.35)] backdrop-blur-xl">
        <div className="flex items-center gap-4 p-4">
          <div className="relative">
            <Image
              src="/profile.jpg"
              alt={home.photoAlt}
              width={128}
              height={128}
              priority
              className="size-14 rounded-full object-cover object-[60%_30%] ring-2 ring-background"
            />
            <span className="absolute right-0 bottom-0 size-3.5 rounded-full bg-accent ring-2 ring-surface" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold tracking-tight">
              {site.name}
            </p>
            <p className="truncate text-sm text-muted">{home.role}</p>
          </div>
        </div>

        {/* Code window */}
        <div className="overflow-hidden rounded-[1.25rem] border border-border bg-background/80">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
            <span className="size-2.5 rounded-full bg-foreground/15" />
            <span className="size-2.5 rounded-full bg-foreground/15" />
            <span className="size-2.5 rounded-full bg-accent/70" />
            <span className="ml-3 font-mono text-xs text-muted">david.ts</span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[0.8rem]/6 text-muted">
            <code>
              <span className="text-accent-text">const</span>{" "}
              <span className="text-foreground">david</span> = {"{\n"}
              {lines.map(([key, value]) => (
                <span key={key}>
                  {"  "}
                  <span className="text-foreground">{key}</span>:{" "}
                  <span className="text-accent-text">"{value}"</span>
                  {",\n"}
                </span>
              ))}
              {"  "}
              <span className="text-foreground">available</span>:{" "}
              <span className="text-accent-text">true</span>
              {",\n};"}
            </code>
          </pre>
        </div>

        <div className="flex items-center justify-between gap-3 px-3 pt-3 pb-1.5">
          <p className="flex min-w-0 items-center gap-1.5 text-xs text-muted">
            <MapPinIcon className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate">{home.location}</span>
          </p>
          <div className="flex gap-1.5">
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              <LinkedInIcon className="size-3.5" />
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid size-9 place-items-center rounded-full border border-border text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              <GitHubIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </m.div>
  );
}
