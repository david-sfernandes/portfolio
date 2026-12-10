import techList from "@/data/tech.json";
import type { PropsWithDictionary } from "@/types/types";
import Marquee from "../motion/marquee";
import TechLogo from "../ui/tech-logo";

/** Full-width infinite strip of technologies, right below the hero. */
export default function TechStrip({ dictionary }: PropsWithDictionary) {
  return (
    <section
      aria-label={dictionary.techStrip.label}
      className="border-y border-border bg-surface/50 py-5"
    >
      <Marquee duration={120}>
        {techList.data.map((tech) => (
          <div key={tech.name} className="flex items-center gap-3 pl-8">
            <TechLogo tech={tech} className="size-6" />
            <span className="text-sm font-medium whitespace-nowrap text-muted">
              {tech.name}
            </span>
            <span
              aria-hidden
              className="ml-5 size-1 rounded-full bg-accent/50"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
