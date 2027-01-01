import { Fragment } from "react";
import { cn } from "@/lib/utils";

/** Renders one line's segments. `{ em }` becomes the italic serif word. */
export function Segments({ segs }) {
  return segs.map((s, i) =>
    s.em ? (
      <em key={i} data-emph="">
        {s.em}
      </em>
    ) : (
      <Fragment key={i}>{s.t}</Fragment>
    )
  );
}

/**
 * A headline set as deliberate lines. Each line sits in a mask so it can rise in.
 * reveal: "css" animates on first paint (hero), "js" leaves a hook for GSAP, "none" is static.
 */
export function Lines({ lines, reveal = "none", lineClassName, offset = 0 }) {
  // The " " between lines keeps words apart for screen readers and copy-paste.
  return lines.map((segs, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="line-mask">
        <span
          data-line={reveal === "js" ? "" : undefined}
          className={cn(reveal === "css" && "rise", lineClassName)}
          style={reveal === "css" ? { "--i": i + offset } : undefined}
        >
          <Segments segs={segs} />
        </span>
      </span>
    </Fragment>
  ));
}

/** Plain text of a line list, for aria-labels and metadata. */
export function linesToText(lines) {
  return lines.map((segs) => segs.map((s) => s.em ?? s.t).join("")).join(" ");
}
