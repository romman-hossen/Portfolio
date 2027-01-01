/** Brand glyph (from simple-icons) inside a chip. Colour and glow come from the chip's --lit and --brand. */
export function SkillLogo({ icon }) {
  return (
    <span aria-hidden="true" className="skill-logo">
      {icon ? (
        <svg viewBox="0 0 24 24" className="size-full" fill="currentColor">
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="font-mono text-mono leading-none font-medium">{"{}"}</span>
      )}
    </span>
  );
}
