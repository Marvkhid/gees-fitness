import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-green text-background hover:bg-accent-green-dim shadow-[0_0_0_0_rgba(50,215,75,0)] hover:shadow-[0_0_32px_-4px_rgba(50,215,75,0.55)]",
  secondary: "bg-transparent text-foreground border border-line hover:border-foreground/40 hover:bg-surface",
  ghost: "bg-transparent text-foreground hover:bg-surface",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-heading font-medium tracking-wide transition-all duration-300 ease-out active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none";

export function Button({
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  children,
  className,
  disabled,
}: ButtonProps) {
  const classes = cn(base, variantStyles[variant], sizeStyles[size], className);
  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
