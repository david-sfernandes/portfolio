import { site } from "@/lib/site";
import Marquee from "../motion/marquee";

/** Huge "Let's talk" strip (Ref. 2 "Book a call"); the whole strip is a mailto link. */
export default function TalkMarquee({ text }: { text: string }) {
  return (
    <a
      href={`mailto:${site.email}`}
      aria-label={`${text} — ${site.email}`}
      className="group block border-y border-border py-6 md:py-10"
    >
      <Marquee duration={30}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="flex items-center gap-8 pr-8 font-display text-[clamp(3.25rem,10vw,8.5rem)] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap transition-colors duration-500 group-hover:text-accent-text md:gap-14 md:pr-14"
          >
            {text}
            <span className="font-serif text-[0.7em] font-normal text-accent italic">
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </a>
  );
}
