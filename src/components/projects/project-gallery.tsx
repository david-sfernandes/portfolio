"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary, Project } from "@/types/types";
import CardProject from "./card-project";
import ProjectDialog from "./project-dialog";

/** Project grid + the details dialog it opens. */
export default function ProjectGallery({
  projects,
  labels,
  locale,
}: {
  projects: Project[];
  labels: Dictionary["projects"];
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);
  // Kept after closing so the dialog content doesn't vanish mid-animation
  const [selected, setSelected] = useState<Project | null>(null);

  // Featured projects span both columns; so does a regular one that would
  // otherwise sit alone on the last row.
  const regular = projects.filter((p) => !p.featured);
  const orphan = regular.length % 2 === 1 ? regular.at(-1) : undefined;
  const isWide = (project: Project) => project.featured || project === orphan;

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <CardProject
            key={project.id}
            project={project}
            labels={labels}
            locale={locale}
            index={index}
            wide={isWide(project)}
            onOpen={() => {
              setSelected(project);
              setOpen(true);
            }}
          />
        ))}
      </div>

      {selected && (
        <ProjectDialog
          open={open}
          onClose={() => setOpen(false)}
          project={selected}
          labels={labels}
          locale={locale}
        />
      )}
    </>
  );
}
