import type { LucideIcon } from "lucide-react";

interface FormInputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: LucideIcon;
  required?: boolean;
  error?: string;
  helpText?: string;
  className?: string;
}

export function FormInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  required = false,
  error,
  helpText,
  className = "",
}: FormInputProps) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-3 text-slate-400 dark:text-slate-500 w-5 h-5 pointer-events-none" />
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`w-full px-4 py-2.5 text-base border-2 rounded-lg transition-all duration-200 focus-visible:outline-none dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-500 ${
            error
              ? "border-red-500 focus-visible:ring-2 focus-visible:ring-red-200 dark:focus-visible:ring-red-900"
              : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-200 dark:focus-visible:ring-blue-900"
          } ${Icon ? "pl-11" : ""}`}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm font-medium text-red-600 dark:text-red-400">
          ✕ {error}
        </p>
      )}
      {helpText && !error && (
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {helpText}
        </p>
      )}
    </div>
  );
}
