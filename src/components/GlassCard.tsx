import { ReactNode, CSSProperties } from "react";
import { cn } from "../lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  liquid?: boolean;
  style?: CSSProperties;
}

export const GlassCard = ({
  children,
  className,
  hover = true,
  glow = false,
  liquid = false,
  style,
}: GlassCardProps) => {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        hover ? "glass-hover" : "glass",
        glow && "pulse-glow",
        liquid && "liquid-overlay",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
};
