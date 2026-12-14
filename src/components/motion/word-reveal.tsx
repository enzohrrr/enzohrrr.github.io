import { Fragment, type CSSProperties } from "react";

const WORD_SEPARATOR = " ";

export function WordReveal({
  text,
  delayMs = 0,
}: {
  text: string;
  delayMs?: number;
}) {
  const words = text.split(WORD_SEPARATOR);
  const lastIndex = words.length - 1;

  return words.map((word, index) => {
    const style: CSSProperties = {
      animationDelay: `calc(${delayMs}ms + ${index} * var(--stagger-step))`,
    };

    return (
      <Fragment key={`${word}-${index}`}>
        <span className="word-mask">
          <span className="inline-block animate-word-rise" style={style}>
            {word}
          </span>
        </span>
        {index < lastIndex && WORD_SEPARATOR}
      </Fragment>
    );
  });
}
