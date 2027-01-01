import { cn } from "@/lib/utils";
import { fieldClass } from "@/components/ui/input";

// shadcn Textarea, restyled to match Input. Grows with content where supported.
function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClass, "min-h-32 resize-none [field-sizing:content]", className)}
      {...props}
    />
  );
}

export { Textarea };
