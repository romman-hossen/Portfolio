import Link from "next/link";

/** Section link: a plain hash on the home page (Lenis smooths it), a route link elsewhere. */
export function SectionLink({ id, onHome, home, className, children, ...props }) {
  if (onHome) {
    return (
      <a href={`#${id}`} className={className} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={`${home}#${id}`} className={className} {...props}>
      {children}
    </Link>
  );
}
