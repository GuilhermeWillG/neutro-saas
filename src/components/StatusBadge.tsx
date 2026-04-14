import { CheckCircle, Pause, Zap } from "lucide-react";

interface StatusBadgeProps {
  status: "active" | "paused" | "completed";
  size?: "sm" | "md";
}

export function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const statusConfig = {
    active: {
      label: "Ativo",
      icon: Zap,
      bgColor: "bg-green-100 dark:bg-green-900/30",
      textColor: "text-green-700 dark:text-green-400",
      dotColor: "bg-green-500",
    },
    paused: {
      label: "Pausado",
      icon: Pause,
      bgColor: "bg-amber-100 dark:bg-amber-900/30",
      textColor: "text-amber-700 dark:text-amber-400",
      dotColor: "bg-amber-500",
    },
    completed: {
      label: "Concluído",
      icon: CheckCircle,
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
      textColor: "text-blue-700 dark:text-blue-400",
      dotColor: "bg-blue-500",
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;
  const sizes = {
    sm: { badge: "px-2 py-1 text-xs", icon: "w-4 h-4" },
    md: { badge: "px-3 py-1.5 text-sm", icon: "w-5 h-5" },
  };
  const sizeConfig = sizes[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full ${sizeConfig.badge} ${config.bgColor} ${config.textColor} transition-all duration-200`}
    >
      <Icon className={sizeConfig.icon} />
      {config.label}
    </span>
  );
}
