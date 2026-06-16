import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "h-[46px] w-full rounded-xl border border-border bg-bg px-3.5 text-[15px] outline-none transition-colors placeholder:text-text-3 focus:border-accent aria-[invalid=true]:border-[oklch(0.6_0.18_25)]",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };
