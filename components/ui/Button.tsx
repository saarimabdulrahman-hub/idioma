import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base = "font-semibold rounded transition-colors disabled:opacity-50 cursor-pointer";

  const variants: Record<string, string> = {
    primary: "bg-red-600 hover:bg-red-700 text-white",
    secondary: "bg-navy-700 hover:bg-slate-600 text-white",
    ghost: "bg-transparent hover:bg-navy-800 text-white border border-slate-600",
  };

  const sizes: Record<string, string> = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
