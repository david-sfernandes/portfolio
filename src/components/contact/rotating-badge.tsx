import { ArrowDownRightIcon } from "lucide-react";

/** Circular text that slowly spins around a fixed arrow (Ref. 1 CTA badge). */
export default function RotatingBadge({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <div aria-hidden className={`relative size-32 ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full animate-spin-slow motion-reduce:animate-none"
      >
        <defs>
          <path
            id="badge-circle"
            d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
          />
        </defs>
        <text className="fill-muted text-[17px] font-medium tracking-[0.2em] uppercase">
          <textPath href="#badge-circle" textLength="488">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto grid size-12 place-items-center rounded-full bg-accent text-accent-foreground">
        <ArrowDownRightIcon className="size-5" />
      </span>
    </div>
  );
}
