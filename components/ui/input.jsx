import { cn } from "@/lib/utils";

// shadcn Input, restyled: underline only, the line turns emerald on focus.
export const fieldClass = cn(
  "block w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-lead text-fg",
  "placeholder:text-quiet transition-colors duration-(--dur-hover) ease-settle",
  "hover:border-fg/30 focus-visible:border-accent focus-visible:outline-none",
  "aria-invalid:border-fg aria-invalid:border-dashed",
  "disabled:cursor-not-allowed disabled:opacity-50"
);

function Input({ className, type = "text", ...props }) {
  return <input type={type} data-slot="input" className={cn(fieldClass, className)} {...props} />;
}

export { Input };
