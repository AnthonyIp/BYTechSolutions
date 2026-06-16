import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Native <select> styled to match the design system. Native is intentional: it stays
 * accessible, light, and works flawlessly in a static export and inside forms.
 */
const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <div className="relative">
    <select
      ref={ref}
      className={cn(
        "h-[46px] w-full appearance-none rounded-xl border border-border bg-bg pl-3.5 pr-10 text-[15px] outline-none transition-colors focus:border-accent",
        className
      )}
      {...props}
    >
      {children}
    </select>
    <ChevronDown
      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-3"
      aria-hidden
    />
  </div>
));
Select.displayName = "Select";

export { Select };
