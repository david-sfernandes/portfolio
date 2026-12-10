import type { PropsWithDictionary } from "@/types/types";
import MDText from "../MDText";
import { Reveal } from "../motion/reveal";
import SectionHeading from "../ui/section-heading";

export default function About({ dictionary }: PropsWithDictionary) {
  const { about } = dictionary;

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container-page flex flex-col items-center gap-10 md:gap-14">
        <SectionHeading
          layout="center"
          eyebrow={about.eyebrow}
          title={about.title}
        />

        <Reveal
          delay={0.1}
          className="flex max-w-2xl flex-col gap-6 text-center"
        >
          <MDText className="text-lg/relaxed text-muted text-pretty md:text-xl/relaxed">
            {about.description}
          </MDText>
        </Reveal>
      </div>
    </section>
  );
}
