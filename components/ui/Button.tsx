import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed";

  const variants: Record<string, string> = {
    primary:
      "bg-teal-600 hover:bg-teal-500 text-white shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30",
    secondary:
      "bg-zinc-900 hover:bg-zinc-800 text-white shadow-sm",
    ghost:
      "bg-white/10 hover:bg-white/20 text-white border border-white/10",
    danger:
      "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/20",
    outline:
      "border border-zinc-300 hover:border-zinc-400 text-zinc-700 hover:text-zinc-900 bg-white hover:bg-zinc-50",
  };

  const sizes: Record<string, string> = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base",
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
