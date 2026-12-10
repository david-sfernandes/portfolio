import type { Variants } from "motion/react";
import * as m from "motion/react-client";
import type { PropsWithChildren } from "react";

/** Shared easing: fast start, long soft landing (no bounce). */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE_OUT },
  },
};

type RevealProps = PropsWithChildren<{
  className?: string;
  delay?: number;
}>;

/** Fades + lifts its content in the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-64px" }}
      variants={{
        hidden: revealVariants.hidden,
        show: {
          ...(revealVariants.show as object),
          transition: { duration: 0.8, ease: EASE_OUT, delay },
        },
      }}
    >
      {children}
    </m.div>
  );
}

/** Reveals its <StaggerItem> children one after another. */
export function Stagger({
  children,
  className,
  delay = 0,
  step = 0.08,
}: RevealProps & { step?: number }) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-64px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: step, delayChildren: delay } },
      }}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <m.div className={className} variants={revealVariants}>
      {children}
    </m.div>
  );
}
