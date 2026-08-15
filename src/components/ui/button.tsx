import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-medium transition duration-200 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  /** Solid ink — the primary "Start a Project" treatment. */
  primary: "bg-ink text-bone hover:-translate-y-1",
  /** Outlined — pairs with primary as "See Our Work". */
  secondary: "border border-line text-ink hover:bg-ink/5",
  /** Solid bone — for use on dark or accent-colored section backgrounds. */
  inverse: "bg-bone text-ink hover:-translate-y-1",
} as const;

type Variant = keyof typeof variants;

interface SharedProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type LinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

type ButtonElementProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = LinkProps | ButtonElementProps;

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  const classes = cn(baseStyles, variants[variant], className);

  if (props.href !== undefined) {
    const { href, children, ...rest } = props as LinkProps;
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const { children, ...rest } = props as ButtonElementProps;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
