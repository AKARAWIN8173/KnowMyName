import { Fragment } from 'react';

const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null;
const LETTER_DELAY_MS = 40;
const MAX_TYPE_DELAY_MS = 1000;

export default function ScrollType({ children, dot = false }) {
  if (!segmenter) {
    return (
      <span className="scroll-type">
        {children}
        {dot && <span className="dot">.</span>}
      </span>
    );
  }

  const text = dot ? `${children}.` : children;
  const letters = Array.from(segmenter.segment(text), ({ segment }) => segment);
  const step = Math.min(LETTER_DELAY_MS, MAX_TYPE_DELAY_MS / Math.max(1, letters.length - 1));

  return (
    <>
      <span className="scroll-type-label">{text}</span>
      <span className="scroll-type" aria-hidden="true">
        {letters.map((letter, index) => {
          if (/^\s+$/.test(letter)) return <Fragment key={index}>{letter}</Fragment>;

          const isDot = dot && index === letters.length - 1;
          return (
            <span
              key={index}
              className={isDot ? 'scroll-type-letter dot' : 'scroll-type-letter'}
              style={{ '--scroll-type-delay': `${index * step}ms` }}
            >
              {letter}
            </span>
          );
        })}
      </span>
    </>
  );
}
