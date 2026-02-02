import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const glassButtonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "glass-hover btn-glow text-foreground hover:text-primary",
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 btn-glow glow-primary",
        secondary:
          "glass text-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-secondary/50 text-foreground",
        outline:
          "glass border-primary/30 text-primary hover:border-primary/60 hover:glow-primary gradient-border",
        danger:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        default: "h-11 px-6 py-2 text-sm",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface GlassButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(glassButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

GlassButton.displayName = "GlassButton";
