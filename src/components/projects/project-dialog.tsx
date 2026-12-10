"use client";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { XIcon } from "lucide-react";
import Image from "next/image";
import { contentKey, type Locale } from "@/lib/i18n";
import type { Dictionary, Project } from "@/types/types";
import Badge from "../ui/badge";
import { GitHubIcon } from "../ui/brand-icons";
import { ButtonLink, buttonClass } from "../ui/button";
import { splitProjectName } from "./project-name";

export default function ProjectDialog({
  open,
  onClose,
  project,
  labels,
  locale,
}: {
  open: boolean;
  onClose: () => void;
  project: Project;
  labels: Dictionary["projects"];
  locale: Locale;
}) {
  const lang = contentKey(locale);
  const { title, subtitle } = splitProjectName(project.name[lang]);
  const paragraphs = project.description[lang].split("\n").filter(Boolean);

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-black/55 backdrop-blur-sm transition duration-300 ease-out data-closed:opacity-0"
      />

      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-3 sm:items-center md:p-8">
          <DialogPanel
            transition
            className="w-full max-w-3xl rounded-[1.75rem] border border-border bg-background p-2 shadow-2xl transition duration-500 ease-out-soft data-closed:translate-y-8 data-closed:scale-[0.98] data-closed:opacity-0"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.25rem] border border-border bg-surface-2">
              <Image
                src={project.image_url}
                alt={`${labels.imageAlt}: ${title}`}
                fill
                sizes="(min-width: 768px) 760px, 100vw"
                className="object-cover object-top"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={labels.close}
                className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border border-border bg-background/85 backdrop-blur transition-colors hover:bg-background"
              >
                <XIcon className="size-4.5" />
              </button>
            </div>

            <div className="flex flex-col gap-6 p-4 md:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.status === "soon" && (
                    <Badge tone="accent">{labels.soon}</Badge>
                  )}
                  <Badge>{project.category[lang]}</Badge>
                  <Badge>{project.year}</Badge>
                </div>
                <DialogTitle className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance md:text-4xl">
                  {title}
                </DialogTitle>
                {subtitle && <p className="text-muted">{subtitle}</p>}
              </div>

              <div className="flex flex-col gap-4 text-base/relaxed text-muted text-pretty">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-6">
                <p className="text-xs font-medium tracking-[0.2em] text-muted uppercase">
                  {labels.stack}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech_list.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              {(project.url || project.repository_url) && (
                <div className="flex flex-wrap gap-3">
                  {project.url && (
                    <ButtonLink
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {labels.visit}
                    </ButtonLink>
                  )}
                  {project.repository_url && (
                    <a
                      href={project.repository_url}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonClass("secondary")}
                    >
                      <GitHubIcon className="size-4" />
                      {labels.repository}
                    </a>
                  )}
                </div>
              )}
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
