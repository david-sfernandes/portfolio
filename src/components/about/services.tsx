import type { PropsWithDictionary } from "@/types/types";
import { Reveal } from "../motion/reveal";
import SectionHeading from "../ui/section-heading";
import ServiceList from "./service-list";

export default function Services({ dictionary }: PropsWithDictionary) {
  const { services } = dictionary;

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          layout="split"
          eyebrow={services.eyebrow}
          title={services.title}
          description={services.description}
        />
        <Reveal>
          <ServiceList items={services.items} />
        </Reveal>
      </div>
    </section>
  );
}
