import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = "", ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && <label className="block text-sm text-slate-400 mb-1">{label}</label>}
      <input
        className={`w-full px-4 py-3 bg-navy-800 border border-slate-600 rounded text-white placeholder-slate-500 focus:outline-none focus:border-white transition-colors ${error ? "border-red-500" : ""} ${className}`}
        {...props}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
