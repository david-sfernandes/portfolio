import type { PropsWithChildren } from "react";

/**
 * Small uppercase label placed above section titles.
 * - "default": accent dot + label (left-aligned headings).
 * - "centered": plain label, no ornaments (centered headings).
 */
export default function Eyebrow({
  children,
  pulse = false,
  variant = "default",
  className = "",
}: PropsWithChildren<{
  pulse?: boolean;
  variant?: "default" | "centered";
  className?: string;
}>) {
  const label =
    "text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted";

  if (variant === "centered") {
    // Negative right margin offsets the trailing letter-spacing so the
    // label sits truly centered
    return <p className={`-mr-[0.2em] ${label} ${className}`}>{children}</p>;
  }

  return (
    <p className={`inline-flex items-center gap-2.5 ${label} ${className}`}>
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
