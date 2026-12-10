import { Reveal } from "../motion/reveal";
import Emphasis from "./emphasis";
import Eyebrow from "./eyebrow";

/**
 * Eyebrow + large display title (supports *emphasis*) + optional description.
 * "split" puts the description on the right on large screens (Ref. 2 style).
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  layout = "stacked",
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  layout?: "stacked" | "split" | "center";
  id?: string;
}) {
  const wrapper = {
    stacked: "flex flex-col gap-5 max-w-3xl",
    center: "flex flex-col gap-5 items-center text-center max-w-3xl mx-auto",
    split:
      "grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16 [&>div]:flex [&>div]:flex-col [&>div]:gap-5",
  }[layout];

  return (
    <Reveal className={wrapper}>
      <div className={layout === "split" ? "" : "contents"}>
        <Eyebrow variant={layout === "center" ? "centered" : "default"}>
          {eyebrow}
        </Eyebrow>
        <h2
          id={id}
          className="font-display text-4xl/[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-5xl/[1.05] lg:text-6xl/[1.02]"
        >
          <Emphasis>{title}</Emphasis>
        </h2>
      </div>
      {description && (
        <p className="text-base/relaxed text-muted text-pretty md:text-lg/relaxed max-w-xl">
          {description}
        </p>
      )}
    </Reveal>
  );
}
