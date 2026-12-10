import type { PropsWithDictionary } from "@/types/types";
import { Reveal } from "../motion/reveal";
import SplitText from "../motion/split-text";
import { ButtonLink } from "../ui/button";
import ProfileCard from "./profile-card";

export default function Home({ dictionary }: PropsWithDictionary) {
  const { home } = dictionary;

  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-32 pb-20 md:pt-36"
    >
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <div className="flex flex-col items-start gap-7">
          <h1 className="font-display text-[clamp(2.6rem,6.4vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
            <SplitText text={home.title} delay={0.15} />
          </h1>

          <Reveal delay={0.55}>
            <p className="max-w-lg text-base/relaxed text-muted text-pretty md:text-lg/relaxed">
              {home.description}
            </p>
          </Reveal>

          <Reveal delay={0.65} className="flex flex-wrap gap-3">
            <ButtonLink href="#projects">{home.primaryCta}</ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              {home.secondaryCta}
            </ButtonLink>
          </Reveal>
        </div>

        <ProfileCard dictionary={dictionary} />
      </div>
    </section>
  );
}
