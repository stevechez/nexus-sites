import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Page-width content wrapper. Centralizes the max-width/gutter rhythm
 * from docs/DESIGN_SYSTEM.md so every section shares the same grid.
 */
export function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-6 lg:px-8", className)}
      {...props}
    />
  );
}
