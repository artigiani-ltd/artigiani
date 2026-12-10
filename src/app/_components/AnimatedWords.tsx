import { Fragment, type CSSProperties } from "react";

type AnimatedWordsProps = {
  lines: readonly string[];
  letterClassName: string;
  lineClassName?: string;
};

export function AnimatedWords({
  lines,
  letterClassName,
  lineClassName,
}: AnimatedWordsProps) {
  let letterIndex = 0;
  return lines.map((line, lineIndex) => {
    const words = line.split(" ").map((word, index) => (
      <span key={`${word}-${index}`}>
        {index > 0 ? " " : null}
        <span className="hero-caption-word">
          {Array.from(word).map((letter, characterIndex) => (
            <span
              key={characterIndex}
              className={letterClassName}
              style={{ "--letter-index": letterIndex++ } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </span>
      </span>
    ));
    return lineClassName ? (
      <span key={lineIndex} className={lineClassName}>
        {words}
      </span>
    ) : (
      <Fragment key={lineIndex}>{words}</Fragment>
    );
  });
}
