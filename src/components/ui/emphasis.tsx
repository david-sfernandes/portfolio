import { Fragment } from "react";

export type Token = { text: string; em: boolean };

/**
 * Splits "Build *real* things" into words, flagging the ones wrapped in
 * asterisks. Line breaks ("\n") become their own "\n" tokens.
 */
export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  for (const [i, part] of text.split(/(\*[^*]+\*)/).entries()) {
    const em = i % 2 === 1;
    const clean = em ? part.slice(1, -1) : part;
    for (const line of clean.split(/(\n)/)) {
      if (line === "\n") tokens.push({ text: "\n", em });
      else
        for (const word of line.split(" ").filter(Boolean))
          tokens.push({ text: word, em });
    }
  }
  return tokens;
}

export const emClass =
  "text-accent-text";

/** Renders text, turning *word* into the serif-italic accent style. */
export default function Emphasis({ children }: { children: string }) {
  return children.split(/(\*[^*]+\*)/).map((part, i) =>
    i % 2 === 1 ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: static text segments
      <em key={i} className={emClass}>
        {part.slice(1, -1)}
      </em>
    ) : (
      // biome-ignore lint/suspicious/noArrayIndexKey: static text segments
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
