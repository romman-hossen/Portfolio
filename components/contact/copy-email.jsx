"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";

/** Icon button that copies the address. The tooltip doubles as the confirmation. */
export function CopyEmail({ email, labels }) {
  const [state, setState] = useState("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2400);
  };

  const text = state === "copied" ? labels.copied : state === "failed" ? labels.failed : labels.copy;

  return (
    <TooltipProvider>
      <Tooltip open={state !== "idle" ? true : undefined}>
        <TooltipTrigger
          onClick={copy}
          aria-label={labels.copy}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-pill border border-line-strong text-muted transition-colors duration-(--dur-hover) hover:border-fg/35 hover:text-fg"
        >
          {state === "copied" ? <Check className="size-4 text-accent" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        </TooltipTrigger>
        <TooltipContent>{text}</TooltipContent>
      </Tooltip>
      <span role="status" aria-live="polite" className="sr-only">
        {state !== "idle" ? text : ""}
      </span>
    </TooltipProvider>
  );
}
