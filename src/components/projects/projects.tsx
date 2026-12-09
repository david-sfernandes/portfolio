import projects from "@/data/projects.json";
import type { Locale } from "@/lib/i18n";
import type { PropsWithDictionary } from "@/types/types";
import SectionDescription from "../ui/section-description";
import TitleNode from "../ui/title-node";
import CardProject from "./card-project";

export default function Projects({
  dictionary,
  selectedLanguage,
}: PropsWithDictionary & { selectedLanguage: Locale }) {
  return (
    <section
      className="flex flex-col w-full items-center text-center min-h-screen gap-6 px-6 md:px-10"
      id="projects"
    >
      <TitleNode>{dictionary.projects.title}</TitleNode>
      <SectionDescription>{dictionary.projects.subtitle}</SectionDescription>
      <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-3.5">
        {projects.data.map((project, index) => (
          <CardProject
            project={project}
            key={project.id}
            selectedLanguage={selectedLanguage}
            labels={dictionary.projects}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
