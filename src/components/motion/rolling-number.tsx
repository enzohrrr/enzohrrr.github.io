import type { CSSProperties } from "react";

const DIGIT_COUNT = 10;
const DIGITS = Array.from({ length: DIGIT_COUNT }, (_, digit) => String(digit));
const DIGIT_PATTERN = /\d/;

function RollingDigit({ digit }: { digit: number }) {
  const style = { "--digit": digit } as CSSProperties;

  return (
    <span className="odometer-digit">
      <span className="odometer-strip" style={style}>
        {DIGITS.map((stripDigit) => (
          <span key={stripDigit}>{stripDigit}</span>
        ))}
      </span>
    </span>
  );
}

export function RollingNumber({ value }: { value: string }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="flex select-none">
        {Array.from(value).map((character, index) =>
          DIGIT_PATTERN.test(character) ? (
            <RollingDigit key={index} digit={Number(character)} />
          ) : (
            <span key={index} className="whitespace-pre">
              {character}
            </span>
          )
        )}
      </span>
    </>
  );
}
