"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "accent";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  target?: string;
  rel?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  icon,
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-body font-semibold rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 disabled:pointer-events-none cursor-pointer";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-brand text-surface-0 hover:bg-accent shadow-sm hover:shadow-glow",
    accent:
      "bg-surface-0 text-brand hover:bg-brand-light shadow-md",
    secondary:
      "bg-surface-1 text-text-primary hover:bg-brand-light hover:text-brand border border-text-primary/10",
    outline:
      "bg-transparent border-2 border-text-primary/20 text-text-primary hover:border-brand hover:text-brand",
    ghost:
      "bg-transparent border-2 border-surface-0/40 text-surface-0 hover:bg-surface-0/10 hover:border-surface-0",
  };

  const sizes: Record<ButtonSize, string> = {
    sm: "text-xs px-4 py-2 gap-1.5 tracking-wide uppercase font-bold",
    md: "text-sm px-6 py-3 gap-2",
    lg: "text-base px-8 py-4 gap-2.5",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.15 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={combinedClasses}
        {...motionProps}
      >
        <span>{children}</span>
        {icon && <span className="shrink-0">{icon}</span>}
      </motion.a>
    );
  }

  return (
    <motion.button className={combinedClasses} {...motionProps} {...props}>
      <span>{children}</span>
      {icon && <span className="shrink-0">{icon}</span>}
    </motion.button>
  );
};
