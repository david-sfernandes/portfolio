import projects from "@/data/projects.json";
import type { Locale } from "@/lib/i18n";
import type { Project, PropsWithDictionary } from "@/types/types";
import SectionHeading from "../ui/section-heading";
import ProjectGallery from "./project-gallery";

export default function Projects({
  dictionary,
  selectedLanguage,
}: PropsWithDictionary & { selectedLanguage: Locale }) {
  const { projects: labels } = dictionary;

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          layout="split"
          eyebrow={labels.eyebrow}
          title={labels.title}
          description={labels.description}
        />
        <ProjectGallery
          projects={projects.data as Project[]}
          labels={labels}
          locale={selectedLanguage}
        />
      </div>
    </section>
  );
}
