import techList from "@/data/tech.json";
import type { PropsWithDictionary, Tech, TechCategory } from "@/types/types";
import { Stagger, StaggerItem } from "../motion/reveal";
import SectionHeading from "../ui/section-heading";
import TechLogo from "../ui/tech-logo";

const ORDER: TechCategory[] = [
  "languages",
  "frontend",
  "backend",
  "data",
  "devops",
  "tools",
];

export default function Tools({ dictionary }: PropsWithDictionary) {
  const { tools } = dictionary;
  const groups = ORDER.map((category) => ({
    category,
    items: (techList.data as Tech[]).filter((t) => t.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <section className="py-20 md:py-28" aria-labelledby="tools-title">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          id="tools-title"
          eyebrow={tools.eyebrow}
          title={tools.title}
        />

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ category, items }) => (
            <StaggerItem
              key={category}
              className="flex flex-col gap-6 rounded-3xl border border-border bg-surface p-6 md:p-7"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {tools.categories[category]}
                </h3>
                <span className="text-xs text-muted tabular-nums">
                  {String(items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((tech) => (
                  <li
                    key={tech.name}
                    className="flex items-center gap-2 rounded-full border border-border bg-background py-1.5 pr-3.5 pl-2 text-sm transition-[transform,border-color] duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-border-strong"
                  >
                    <TechLogo tech={tech} className="size-4.5" />
                    {tech.name}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
