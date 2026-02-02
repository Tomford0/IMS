import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "../lib/utils";

export interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ className, label, error, type, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-muted-foreground">
            {label}
          </label>
        )}
        <input
          type={type}
          className={cn(
            "input-glass flex h-12 w-full rounded-xl border px-4 py-2 text-sm",
            "placeholder:text-muted-foreground/50",
            error && "border-destructive",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="text-xs text-destructive animate-fade-in">{error}</p>
        )}
      </div>
    );
  }
);

GlassInput.displayName = "GlassInput";
