import { ArrowUpRightFromSquareIcon } from "lucide-react";
import { div as Div } from "motion/react-client";
import Image from "next/image";
import { contentKey, type Locale } from "@/lib/i18n";
import type { Dictionary, Project } from "@/types/types";
import TechNode from "./tech-node";

export default function CardProject({
  project,
  selectedLanguage,
  labels,
  index,
}: {
  project: Project;
  selectedLanguage: Locale;
  labels: Dictionary["projects"];
  index: number;
}) {
  const lang = contentKey(selectedLanguage);
  const duration = 0.4 + index * 0.1;
  const name = project.name[lang];

  return (
    <Div
      className="card-layout card-project"
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-150px" }}
      transition={{
        duration: duration,
        scale: { type: "spring", visualDuration: duration, bounce: 0.5 },
      }}
    >
      <div className="w-full aspect-video overflow-hidden rounded-xl">
        <Image
          className="object-cover size-full"
          src={project.image_url}
          width={440}
          height={640}
          alt={`${labels.imageAlt}: ${name}`}
        />
      </div>
      <h5>{name}</h5>
      <p>{project.description[lang]}</p>
      <div className="tech-list">
        {project.tech_list.map((tech) => (
          <TechNode key={`${project.id}-${tech.toLowerCase()}`}>
            {tech}
          </TechNode>
        ))}
      </div>
      <div className="flex w-full gap-2.5">
        <a href={project.url} className="visit-btn">
          {labels.visit}
          <ArrowUpRightFromSquareIcon
            className="text-background/80 size-4.5 mt-0.5"
            aria-hidden
          />
        </a>
        {project.repository_url && (
          <a
            href={project.repository_url}
            className="repo-btn"
            aria-label={labels.repository}
            title={labels.repository}
          >
            {/* Swapped with CSS so the server render matches the theme */}
            <Image
              src="/github.svg"
              width={24}
              height={24}
              className="size-6 dark:hidden"
              alt=""
            />
            <Image
              src="/github-white.svg"
              width={24}
              height={24}
              className="size-6 hidden dark:block"
              alt=""
            />
          </a>
        )}
      </div>
    </Div>
  );
}
