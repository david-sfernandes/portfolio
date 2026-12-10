"use client";
import { PlusIcon } from "lucide-react";
import { useId, useState } from "react";
import type { Dictionary } from "@/types/types";
import Badge from "../ui/badge";

type Item = Dictionary["services"]["items"][number];

/** Accordion of services; one row open at a time (first one by default). */
export default function ServiceList({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <ul className="border-t border-border">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <li key={item.title} className="border-b border-border">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-5 py-6 text-left md:gap-10 md:py-8"
              >
                <span className="w-6 text-xs font-medium text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`flex-1 font-display text-2xl font-semibold tracking-[-0.03em] transition-[color,transform] duration-500 ease-out-soft group-hover:translate-x-1.5 md:text-4xl ${isOpen ? "text-foreground" : "text-foreground/55 group-hover:text-foreground"}`}
                >
                  {item.title}
                </span>
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,rotate] duration-500 ease-out-soft ${isOpen ? "rotate-45 border-accent bg-accent text-accent-foreground" : "border-border text-muted group-hover:border-border-strong"}`}
                >
                  <PlusIcon className="size-4" aria-hidden />
                </span>
              </button>
            </h3>

            {/* grid-rows 0fr -> 1fr animates the height smoothly */}
            <div
              id={panelId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <div className="flex flex-col gap-5 pb-8 pl-11 md:flex-row md:items-end md:justify-between md:gap-10 md:pl-16">
                  <p className="max-w-xl text-base/relaxed text-muted text-pretty">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2 md:max-w-sm md:justify-end">
                    {item.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
