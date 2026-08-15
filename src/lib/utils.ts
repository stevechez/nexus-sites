import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind class names safely, letting later classes override
 * conflicting earlier ones (e.g. a default `max-w-7xl` overridden by
 * a caller-supplied `max-w-5xl`).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
