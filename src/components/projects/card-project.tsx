"use client";
import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import { contentKey, type Locale } from "@/lib/i18n";
import type { Dictionary, Project } from "@/types/types";
import { Reveal } from "../motion/reveal";
import Badge from "../ui/badge";
import { splitProjectName } from "./project-name";

export default function CardProject({
  project,
  labels,
  locale,
  index,
  wide,
  onOpen,
}: {
  project: Project;
  labels: Dictionary["projects"];
  locale: Locale;
  index: number;
  wide: boolean;
  onOpen: () => void;
}) {
  const lang = contentKey(locale);
  const { title } = splitProjectName(project.name[lang]);
  const featured = project.featured;

  return (
    <Reveal delay={(index % 2) * 0.1} className={wide ? "md:col-span-2" : ""}>
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`${labels.details}: ${title}`}
        className={`group flex h-full w-full flex-col gap-2 rounded-[1.75rem] border border-border bg-surface p-2 text-left transition-[transform,box-shadow,border-color] duration-500 ease-out-soft hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.3)] ${wide ? "md:grid md:grid-cols-[0.85fr_1.35fr]" : ""}`}
      >
        <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.status === "soon" && (
                <Badge tone="accent">{labels.soon}</Badge>
              )}
              <Badge>{project.category[lang]}</Badge>
              <Badge>{project.year}</Badge>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-background text-muted transition-[background-color,color,border-color,rotate] duration-500 ease-out-soft group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowUpRightIcon className="size-4" aria-hidden />
            </span>
          </div>

          <h3
            className={`font-display font-semibold tracking-[-0.03em] text-balance ${featured ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"}`}
          >
            {title}
          </h3>
          <p className="text-sm/relaxed text-muted text-pretty md:text-base/relaxed">
            {project.summary[lang]}
          </p>
          <p className="mt-auto pt-2 text-xs text-muted">
            {project.tech_list.slice(0, 4).join(" · ")}
          </p>
        </div>

        <div
          className={`relative overflow-hidden rounded-[1.25rem] border border-border bg-surface-2 ${wide ? "aspect-[16/10] md:aspect-auto md:min-h-80" : "aspect-[16/10]"}`}
        >
          <Image
            src={project.image_url}
            alt={`${labels.imageAlt}: ${title}`}
            fill
            sizes={
              wide
                ? "(min-width: 768px) 700px, 100vw"
                : "(min-width: 768px) 560px, 100vw"
            }
            className="object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
          />
        </div>
      </button>
    </Reveal>
  );
}
