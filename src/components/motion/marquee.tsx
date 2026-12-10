import type { ReactNode } from "react";

/**
 * Infinite horizontal strip. Content is rendered twice and the track slides
 * by half its width, so the loop is seamless. Pauses on hover and stops for
 * prefers-reduced-motion.
 */
export default function Marquee({
  children,
  duration = 40,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`group flex overflow-hidden mask-fade-x ${className}`}>
      <div
        className="flex w-max shrink-0 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        // Set on the element itself: a var() inside the @theme animation would
        // resolve on :root, so a per-instance duration would never apply.
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
