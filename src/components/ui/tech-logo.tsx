import Image from "next/image";
import type { Tech } from "@/types/types";

/** Technology logo; monochrome logos are inverted on the dark theme. */
export default function TechLogo({
  tech,
  className = "size-6",
}: {
  tech: Tech;
  className?: string;
}) {
  return (
    <Image
      src={`/tech/${tech.image}`}
      width={48}
      height={48}
      alt=""
      className={`shrink-0 object-contain ${tech.mono ? "dark:invert" : ""} ${className}`}
    />
  );
}
