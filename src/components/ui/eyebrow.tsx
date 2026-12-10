import type { PropsWithChildren } from "react";

/** Small uppercase label with an accent dot, placed above section titles. */
export default function Eyebrow({
  children,
  pulse = false,
  className = "",
}: PropsWithChildren<{ pulse?: boolean; className?: string }>) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted ${className}`}
    >
      <span className="relative flex size-1.5">
        {pulse && (
          <span className="absolute inset-0 rounded-full bg-accent animate-ping-soft motion-reduce:hidden" />
        )}
        <span className="relative size-1.5 rounded-full bg-accent" />
      </span>
      {children}
    </p>
  );
}
