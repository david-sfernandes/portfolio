import * as m from "motion/react-client";
import { emClass, tokenize } from "../ui/emphasis";
import { EASE_OUT } from "./reveal";

/**
 * Headline whose words slide up from behind a mask, one after another.
 * Supports *emphasis* and "\n" line breaks.
 */
export default function SplitText({
  text,
  delay = 0,
  step = 0.06,
}: {
  text: string;
  delay?: number;
  step?: number;
}) {
  const tokens = tokenize(text);

  return (
    <m.span
      className="block"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: step, delayChildren: delay } },
      }}
    >
      <span className="sr-only">{text.replaceAll("*", "")}</span>
      <span aria-hidden>
        {tokens.map((token, i) =>
          token.text === "\n" ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: static headline
            <br key={i} />
          ) : (
            // biome-ignore lint/suspicious/noArrayIndexKey: static headline
            <span key={i}>
              <span className="inline-block pb-[0.12em] mb-[-0.12em] align-bottom">
                <m.span
                  className={`inline-block ${token.em ? emClass : ""}`}
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    show: {
                      y: "0%",
                      opacity: 1,
                      transition: { duration: 0.9, ease: EASE_OUT },
                    },
                  }}
                >
                  {token.text}
                </m.span>
              </span>{" "}
            </span>
          ),
        )}
      </span>
    </m.span>
  );
}
