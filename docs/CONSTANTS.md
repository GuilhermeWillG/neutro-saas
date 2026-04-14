# 📦 Constantes Centralizadas

Arquivo: `src/constants/index.ts`

Todas as constantes do aplicativo estão centralizadas em um único arquivo para facilitar manutenção e alterações em todo o projeto.

---

## PROJECT_STATUS

Define os possíveis estados de um projeto.

```typescript
export const PROJECT_STATUS = {
  ACTIVE: "active",
  PAUSED: "paused",
  COMPLETED: "completed",
} as const;
```

### Uso

```tsx
import { PROJECT_STATUS } from "../constants";

if (project.status === PROJECT_STATUS.ACTIVE) {
  // Executar lógica para projetos ativos
}

// Type-safe - TypeScript reconhece os valores válidos
const status: typeof PROJECT_STATUS[keyof typeof PROJECT_STATUS] = "active";
```

---

## PROJECT_STATUS_LABELS

Tradução dos status para português.

```typescript
export const PROJECT_STATUS_LABELS: Record<string, string> = {
  [PROJECT_STATUS.ACTIVE]: "Ativo",
  [PROJECT_STATUS.PAUSED]: "Pausado",
  [PROJECT_STATUS.COMPLETED]: "Concluído",
};
```

### Uso

```tsx
import { PROJECT_STATUS_LABELS, PROJECT_STATUS } from "../constants";

const label = PROJECT_STATUS_LABELS[project.status];
// label = "Ativo" or "Pausado" or "Concluído"
```

---

## PROJECT_STATUS_STYLES

Estilos Tailwind CSS para cada status (cores e backgrounds).

```typescript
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
```

### Uso

```tsx
import { PROJECT_STATUS_STYLES } from "../constants";

const styles = PROJECT_STATUS_STYLES[project.status];
// { container: "bg-green-100 dark:bg-green-900", text: "..." }

<span className={`${styles.container} ${styles.text} px-4 py-2 rounded`}>
  {label}
</span>
```

---

## SIDEBAR_MENU_ITEMS

Itens do menu lateral - caminho, rótulo e ícone.

```typescript
export const SIDEBAR_MENU_ITEMS = [
  { icon: Home, label: "Dashboard", path: "/dashboard" },
  { icon: FolderOpen, label: "Projetos", path: "/projects" },
  { icon: CreditCard, label: "Assinatura", path: "/billing" },
  { icon: Settings, label: "Configurações", path: "/settings" },
];
```

### Como Adicionar um Novo Item no Menu

```typescript
import { Home, FolderOpen, CreditCard, Settings, BarChart3 } from "lucide-react";

export const SIDEBAR_MENU_ITEMS = [
  // ... itens existentes
  { icon: BarChart3, label: "Relatórios", path: "/reports" },  // ← Novo
];
```

### Uso

```tsx
import { SIDEBAR_MENU_ITEMS } from "../constants";

export function Sidebar() {
  return (
    <nav>
      {SIDEBAR_MENU_ITEMS.map((item) => (
        <NavLink key={item.path} to={item.path}>
          <item.icon />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
```

---

## BILLING_PLANS

Planos de preço do SaaS.

```typescript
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
```

### Como Adicionar um Novo Plano

```typescript
// Adicionar ao final do array BILLING_PLANS
{
  id: "pro-plus",
  name: "Pro Plus",
  price: "49",
  period: "/mês",
  features: ["Tudo do Pro", "Integrações avançadas", "Webhooks"],
  isCurrent: false,
}
```

### Uso

```tsx
import { BILLING_PLANS } from "../constants";

export function Billing() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {BILLING_PLANS.map((plan) => (
        <div key={plan.id}>
          <h3>{plan.name}</h3>
          <p>R${plan.price}{plan.period}</p>
          <ul>
            {plan.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
```

---

## COMMON_STYLES

Estilos Tailwind reutilizáveis para manter consistência visual.

```typescript
export const COMMON_STYLES = {
  // Cards
  card: "bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800",
  
  // Buttons
  buttonPrimary: "bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white",
  buttonSecondary: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400",
  buttonDanger: "text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 dark:text-red-400",
  
  // Inputs
  input: "w-full px-4 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 placeholder:text-slate-500 dark:placeholder:text-slate-400",
  
  // Text
  heading1: "text-4xl font-bold text-slate-900 dark:text-white",
  heading2: "text-2xl font-semibold text-slate-900 dark:text-white",
  textMuted: "text-slate-500 dark:text-slate-400",
  textMutedSm: "text-sm text-slate-500 dark:text-slate-400",
};
```

### Como Usar COMMON_STYLES

```tsx
import { COMMON_STYLES } from "../constants";
import { Card } from "../components/Card";

export function MyPage() {
  return (
    <Card>
      <h1 className={COMMON_STYLES.heading1}>Título</h1>
      <p className={COMMON_STYLES.textMuted}>Descrição</p>
      <button className={`${COMMON_STYLES.buttonPrimary} py-2 px-4 rounded`}>
        Ação
      </button>
    </Card>
  );
}
```

---

## ERROR_MESSAGES

Mensagens de erro padronizadas para todo o app.

```typescript
export const ERROR_MESSAGES = {
  AUTH_FAILED: "Email ou senha incorretos.",
  PASSWORD_MISMATCH: "As senhas não coincidem",
  ACCOUNT_CREATE_ERROR: "Erro ao criar conta. Tente outro email.",
  PASSWORD_RESET_ERROR: "Erro ao enviar email. Verifique o endereço informado.",
  SETTINGS_SAVE_ERROR: "Erro ao salvar configurações.",
  DELETE_CONFIRMATION: "Tem certeza que deseja excluir este projeto?",
};
```

### Uso

```tsx
import { ERROR_MESSAGES } from "../constants";

// No login
catch (error) {
  setError(ERROR_MESSAGES.AUTH_FAILED);
}

// Na confirmação de delete
if (confirm(ERROR_MESSAGES.DELETE_CONFIRMATION)) {
  await deleteProject(id);
}
```

---

## SUCCESS_MESSAGES

Mensagens de sucesso padronizadas.

```typescript
export const SUCCESS_MESSAGES = {
  SETTINGS_SAVED: "Configurações salvas com sucesso!",
  PASSWORD_RESET_SENT: "Email enviado! Verifique sua caixa de entrada.",
};
```

### Uso

```tsx
import { SUCCESS_MESSAGES } from "../constants";

try {
  // ... salvar dados
  alert(SUCCESS_MESSAGES.SETTINGS_SAVED);
} catch (error) {
  alert(ERROR_MESSAGES.SETTINGS_SAVE_ERROR);
}
```

---

## Como Adicionar uma Nova Constante

1. **Abrir** `src/constants/index.ts`
2. **Adicionar a constante** ao final do arquivo
3. **Exportar explicitamente**: `export const MINHA_CONSTANTE = ...`
4. **Usar em qualquer lugar**:

```tsx
import { MINHA_CONSTANTE } from "../constants";
```

Exemplo completo de adição:

```typescript
// Para um novo tipo de alerta
export const ALERT_TYPES = {
  INFO: "info",
  WARNING: "warning",
  ERROR: "error",
  SUCCESS: "success",
} as const;

export const ALERT_STYLES = {
  [ALERT_TYPES.INFO]: "bg-blue-100 text-blue-700",
  [ALERT_TYPES.WARNING]: "bg-yellow-100 text-yellow-700",
  [ALERT_TYPES.ERROR]: "bg-red-100 text-red-700",
  [ALERT_TYPES.SUCCESS]: "bg-green-100 text-green-700",
};
```
