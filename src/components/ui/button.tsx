import { ArrowUpRightIcon } from "lucide-react";
import type { AnchorHTMLAttributes, PropsWithChildren } from "react";

export type ButtonVariant = "primary" | "secondary" | "accent";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-foreground text-background pl-5 pr-1.5 py-1.5 hover:shadow-[0_8px_30px_-8px_var(--glow)]",
  secondary:
    "border border-border-strong bg-background/60 backdrop-blur px-5 py-2.5 hover:bg-surface",
  accent:
    "bg-accent text-accent-foreground pl-5 pr-1.5 py-1.5 hover:shadow-[0_8px_30px_-6px_var(--glow)]",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

/** Circle with an arrow that nudges diagonally on hover. */
export function ButtonArrow({ variant }: { variant: ButtonVariant }) {
  if (variant === "secondary") return null;
  const circle =
    variant === "primary"
      ? "bg-background text-foreground"
      : "bg-accent-foreground text-accent";
  return (
    <span
      className={`grid size-8 place-items-center overflow-hidden rounded-full ${circle}`}
    >
      <ArrowUpRightIcon
        className="size-4 transition-transform duration-300 ease-out-soft group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        aria-hidden
      />
    </span>
  );
}

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: PropsWithChildren<
  AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: ButtonVariant }
>) {
  return (
    <a className={buttonClass(variant, className)} {...props}>
      {children}
      <ButtonArrow variant={variant} />
    </a>
  );
}
