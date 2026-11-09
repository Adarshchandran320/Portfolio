import React from 'react';

export default function Tag({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  onClick,
  ...props
}) {
  const baseStyles = "inline-flex items-center font-mono font-medium rounded-full transition-colors select-none";

  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-[10px]",
    md: "px-3 py-1 text-[11px]",
    lg: "px-4 py-1.5 text-xs font-semibold"
  }[size] || "px-3 py-1 text-[11px]";

  const variantStyles = {
    default: "bg-pill border border-ink text-ink hover:border-accent",
    accent: "bg-surface border border-accent text-accent font-bold",
    active: "bg-accent text-surface border border-transparent font-bold",
    neutral: "bg-surface-container-low border border-border-light text-muted",
    white: "bg-surface border border-ink text-ink font-bold shadow-sm"
  }[variant] || "bg-pill border border-ink text-ink";

  return (
    <span
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </span>
  );
}
