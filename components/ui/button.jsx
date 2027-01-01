import Link from "next/link";
import { cn } from "@/lib/utils";

// Custom pill button (not shadcn). Renders <Link>, <a> or <button> depending on props.
const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-pill font-medium whitespace-nowrap select-none " +
  "transition-[background-color,color,border-color,box-shadow,transform,filter] duration-(--dur-hover) ease-settle " +
  "active:translate-y-px focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-accent text-accent-ink shadow-cta hover:brightness-110",
  ghost: "border border-line-strong text-fg hover:border-fg/35 hover:bg-fg/[0.04]",
  quiet: "text-muted hover:text-fg",
};

const sizes = {
  sm: "h-9 px-4 text-small",
  md: "h-12 px-6 text-small",
};

export function buttonClass({ variant = "primary", size = "md", className } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({ href, variant, size, className, external, download, children, ...props }) {
  const cls = buttonClass({ variant, size, className });

  if (!href) {
    return (
      <button type="button" className={cls} {...props}>
        {children}
      </button>
    );
  }

  // Files, external URLs and plain hashes skip the router.
  const plain = external || download || href.startsWith("#") || /\.\w+$/.test(href) || href.startsWith("http");
  if (plain) {
    return (
      <a
        href={href}
        className={cls}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} {...props}>
      {children}
    </Link>
  );
}
