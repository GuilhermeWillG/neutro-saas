interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "elevated" | "outlined" | "flat";
  interactive?: boolean;
}

export function Card({
  children,
  className = "",
  variant = "elevated",
  interactive = false,
}: CardProps) {
  const baseStyles =
    "rounded-lg transition-all duration-200 p-6 dark:bg-slate-900 dark:text-slate-100";

  const variants = {
    elevated:
      "bg-white shadow-sm hover:shadow-md dark:bg-slate-800 shadow-slate-200 dark:shadow-slate-950",
    outlined:
      "bg-white border-2 border-slate-200 dark:bg-slate-900 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600",
    flat: "bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700",
  };

  const interactiveStyles = interactive
    ? "cursor-pointer hover:shadow-lg hover:scale-105 dark:hover:shadow-lg dark:hover:shadow-slate-950"
    : "";

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${interactiveStyles} ${className}`}
    >
      {children}
    </div>
  );
}
