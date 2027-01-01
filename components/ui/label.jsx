import { cn } from "@/lib/utils";

// shadcn Label, restyled as a small mono label.
function Label({ className, ...props }) {
  return <label data-slot="label" className={cn("mono-label block select-none", className)} {...props} />;
}

export { Label };
