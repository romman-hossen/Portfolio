/**
 * Text that appears piece by piece (CSS only, no JS). English splits by character;
 * Bangla splits by word so conjuncts are never broken apart. Screen readers get the
 * whole string at once.
 */
export function TypedLine({ text, lang, delay = 0, className }) {
  const pieces = lang === "bn" ? text.split(/(\s+)/) : [...text];
  const step = lang === "bn" ? 4 : 1; // a Bangla word waits as long as ~4 letters

  return (
    <p className={className} style={{ "--d": `${delay}ms` }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {pieces.map((p, i) => (
          <span key={i} className="type-char" style={{ "--c": i * step }}>
            {p}
          </span>
        ))}
        <span className="type-caret" style={{ "--d": `${delay + pieces.length * step * 28}ms` }} />
      </span>
    </p>
  );
}
