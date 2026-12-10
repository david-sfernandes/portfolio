import type { PropsWithChildren } from "react";

/** Small metadata chip (year, category, tech...). */
export default function Badge({
  children,
  tone = "default",
  className = "",
}: PropsWithChildren<{
  tone?: "default" | "accent";
  className?: string;
}>) {
  const tones = {
    default: "border-border bg-background/70 text-muted",
    accent: "border-accent/30 bg-accent/10 text-accent-text",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
