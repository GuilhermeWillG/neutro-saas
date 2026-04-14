// Project Status Constants
export const PROJECT_STATUS = {
  ACTIVE: "active",
  PAUSED: "paused",
  COMPLETED: "completed",
} as const;

export const PROJECT_STATUS_LABELS: Record<string, string> = {
  [PROJECT_STATUS.ACTIVE]: "Ativo",
  [PROJECT_STATUS.PAUSED]: "Pausado",
  [PROJECT_STATUS.COMPLETED]: "Concluído",
};

export const PROJECT_STATUS_STYLES: Record<
  string,
  { container: string; text: string }
> = {
  [PROJECT_STATUS.ACTIVE]: {
    container: "bg-green-100 dark:bg-green-900",
    text: "text-green-700 dark:text-green-300",
  },
  [PROJECT_STATUS.PAUSED]: {
    container: "bg-yellow-100 dark:bg-yellow-900",
    text: "text-yellow-700 dark:text-yellow-300",
  },
  [PROJECT_STATUS.COMPLETED]: {
    container: "bg-slate-100 dark:bg-slate-700",
    text: "text-slate-700 dark:text-slate-300",
  },
};

// Sidebar Menu Items
import { Home, FolderOpen, CreditCard, Settings } from "lucide-react";

export const SIDEBAR_MENU_ITEMS = [
  { icon: Home, label: "Dashboard", path: "/dashboard" },
  { icon: FolderOpen, label: "Projetos", path: "/projects" },
  { icon: CreditCard, label: "Assinatura", path: "/billing" },
  { icon: Settings, label: "Configurações", path: "/settings" },
];

// Billing Plans
export interface BillingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  isCurrent: boolean;
  id: string;
}

export const BILLING_PLANS: BillingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "0",
    period: "/mês",
    features: ["Até 5 projetos", "Suporte básico", "Armazenamento básico"],
    isCurrent: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "29",
    period: "/mês",
    features: [
      "Projetos ilimitados",
      "Suporte prioritário",
      "Relatórios avançados",
      "Integrações",
    ],
    isCurrent: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "99",
    period: "/mês",
    features: [
      "Tudo do Pro",
      "Equipe ilimitada",
      "Suporte dedicado",
      "API completa",
    ],
    isCurrent: false,
  },
];

// UI Constants
export const COMMON_STYLES = {
  // Cards
  card: "bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800",
  cardBase: "bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800",
  
  // Buttons
  buttonPrimary: "bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white",
  buttonSecondary: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400",
  buttonDanger: "text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 dark:text-red-400",
  
  // Inputs
  input: "w-full px-4 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 placeholder:text-slate-500 dark:placeholder:text-slate-400",
  
  // Text
  heading1: "text-4xl font-bold text-slate-900 dark:text-white",
  heading2: "text-2xl font-semibold text-slate-900 dark:text-white",
  heading3: "text-xl font-semibold text-slate-900 dark:text-white",
  textMuted: "text-slate-500 dark:text-slate-400",
  textMutedSm: "text-sm text-slate-500 dark:text-slate-400",
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  AUTH_FAILED: "Email ou senha incorretos.",
  PASSWORD_MISMATCH: "As senhas não coincidem",
  ACCOUNT_CREATE_ERROR: "Erro ao criar conta. Tente outro email.",
  PASSWORD_RESET_ERROR: "Erro ao enviar email. Verifique o endereço informado.",
  SETTINGS_SAVE_ERROR: "Erro ao salvar configurações.",
  DELETE_CONFIRMATION: "Tem certeza que deseja excluir este projeto?",
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  SETTINGS_SAVED: "Configurações salvas com sucesso!",
  PASSWORD_RESET_SENT: "Email enviado! Verifique sua caixa de entrada.",
} as const;
