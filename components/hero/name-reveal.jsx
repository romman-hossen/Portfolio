import { Fragment } from "react";

/**
 * The hero name, set line by line. Each letter rises out of its line mask on its own,
 * slowly and a little blurred, so the name settles into place (CSS only, no JS).
 * Bangla lines rise as a whole word so conjuncts stay intact.
 */
export function NameReveal({ lines, lang, delay = 150 }) {
  let n = 0; // running letter index across lines, for the stagger

  return lines.map((segs, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="line-mask" data-hero-line="">
        <span>
        {segs.map((s, j) => {
          const text = s.em ?? s.t;
          const pieces = lang === "bn" ? [text] : [...text];
          const letters = pieces.map((ch, k) => (
            <span key={k} className="letter-rise" style={{ "--d": `${delay}ms`, "--l": n++ }}>
              {ch}
            </span>
          ));
          return s.em ? (
            <em key={j} data-emph="">
              {letters}
            </em>
          ) : (
            <Fragment key={j}>{letters}</Fragment>
          );
        })}
        </span>
      </span>
    </Fragment>
  ));
}
