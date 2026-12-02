"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "ghost" | "subtle";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  cursorLabel?: string;
  ariaLabel?: string;
}

export default function MagneticButton({
  children,
  className = "",
  variant = "primary",
  size = "md",
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
  cursorLabel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.2);
    y.set(relY * 0.24);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sizeStyles = {
    sm: "min-h-[44px] px-4 py-2",
    md: "min-h-[44px] px-5 py-3",
    lg: "min-h-[48px] px-6 py-3.5",
  }[size];

  const variantStyles = {
    primary:
      "bg-[var(--brand-red-cta)] text-white hover:bg-[var(--brand-red)] active:scale-[0.98] border border-white/15",
    ghost:
      "bg-transparent text-[var(--ink-primary)] border border-[var(--border-strong)] hover:border-[var(--brand-red-text)] hover:text-[var(--brand-red-text)] active:scale-[0.98]",
    subtle:
      "bg-[var(--bg-elevated)] text-[var(--ink-primary)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] active:scale-[0.98]",
  }[variant];

  const sharedClasses = `inline-flex items-center justify-center gap-2.5 rounded-md font-sans font-medium tracking-normal text-sm transition-colors duration-200 select-none text-center whitespace-normal sm:whitespace-nowrap max-w-full disabled:opacity-50 disabled:cursor-not-allowed ${sizeStyles} ${variantStyles} ${className}`;

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block max-w-full"
      data-cursor={cursorLabel || undefined}
    >
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClick}
            aria-label={ariaLabel}
            className={sharedClasses}
          >
            {children}
          </a>
        ) : href.startsWith("#") ? (
          <a
            href={href}
            onClick={onClick}
            aria-label={ariaLabel}
            className={sharedClasses}
          >
            {children}
          </a>
        ) : (
          <Link
            href={href}
            onClick={onClick}
            aria-label={ariaLabel}
            className={sharedClasses}
          >
            {children}
          </Link>
        )
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={onClick}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
