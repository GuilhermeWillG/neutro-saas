import { Loader2 } from "lucide-react";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  disabled = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  // Base styles com melhor feedback visual
  const baseStyles =
    "font-medium transition-all duration-200 rounded-lg flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 disabled:opacity-60 disabled:cursor-not-allowed";

  // Tamanhos
  const sizes = {
    sm: "px-3 py-1.5 text-sm h-8",
    md: "px-4 py-2.5 text-base h-10",
    lg: "px-6 py-3 text-base h-12",
  };

  // Variantes com melhor comportamento visual
  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 active:scale-95 shadow-sm hover:shadow-md dark:bg-blue-600 dark:hover:bg-blue-500",
    secondary:
      "bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300 active:scale-95 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:active:bg-slate-600",
    danger:
      "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 active:scale-95 shadow-sm hover:shadow-md dark:bg-red-600 dark:hover:bg-red-500",
    ghost:
      "text-slate-600 hover:bg-slate-100 active:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800 dark:active:bg-slate-700",
  };

  return (
    <button
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 size={18} className="animate-spin" />}
      {children}
    </button>
  );
}
