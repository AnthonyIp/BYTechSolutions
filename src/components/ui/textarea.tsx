import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-[108px] w-full resize-y rounded-xl border border-border bg-bg px-3.5 py-3 text-[15px] leading-relaxed outline-none transition-colors placeholder:text-text-3 focus:border-accent aria-[invalid=true]:border-[oklch(0.6_0.18_25)]",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
