# 📚 NeutroSaaS - Guia de Desenvolvedor Completo

Documentação técnica completa do sistema SaaS NeutroSaaS.

## 📖 Índice de Documentação

| Documento| Descrição |
|----------|-----------|
| [🎨 Componentes](./docs/COMPONENTS.md) | Button, Card, FormInput, StatusBadge - Como usar e criar |
| [📦 Constantes](./docs/CONSTANTS.md) | Valores centralizados do projeto (status, estilos, planos) |
| [🔧 Types & Interfaces](./docs/TYPES.md) | Estruturas TypeScript (Project, AuthContextType, etc) |
| [🛠️ Utilities](./docs/UTILS.md) | Funções auxiliares (validação, formatação, erro handling) |
| [📡 Serviços & Contextos](./docs/SERVICES_CONTEXTS.md) | CRUD com Firebase, AuthContext, como criar novos |
| [🚀 Guia de Implementação](./docs/IMPLEMENTATION_GUIDE.md) | **COMECE AQUI** - Como adicionar novas features |
| [✨ Relatório de Limpeza](./CLEANUP_REPORT.md) | O que foi removido/melhorado na refatoração |
| [📋 Documentação Principal](./DOCUMENTATION.md) | Arquitetura e estrutura do projeto |

---

## 🚀 Quick Start

### Adicionar uma Nova Página

```bash
# 1. Criar arquivo de página
# src/pages/MinhaPagina.tsx

import { Card } from "../components/Card";
import { COMMON_STYLES } from "../constants";

export default function MinhaPagina() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className={COMMON_STYLES.heading1}>Minha Página</h1>
      <Card>Conteúdo aqui</Card>
    </div>
  );
}
```

```bash
# 2. Adicionar rota em src/App.tsx
import MinhaPagina from "./pages/MinhaPagina";

<Route path="/minha-pagina" element={<MinhaPagina />} />
```

```bash
# 3. Adicionar ao menu em src/constants/index.ts
import { Icon } from "lucide-react";

export const SIDEBAR_MENU_ITEMS = [
  // ... items existentes
  { icon: Icon, label: "Minha Página", path: "/minha-pagina" },
];
```

---

### Usar um Componente Reutilizável

```tsx
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { FormInput } from "../components/FormInput";
import { StatusBadge } from "../components/StatusBadge";

export function MyFeature() {
  return (
    <Card>
      <FormInput
        label="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <StatusBadge status="active" />

      <Button onClick={handleSave} fullWidth>
        Salvar
      </Button>
    </Card>
  );
}
```

---

### Criar um Novo Componente

```tsx
// src/components/MeuComponente.tsx
import { COMMON_STYLES } from "../constants";

interface MeuComponenteProps {
  title: string;
  variant?: "primary" | "secondary";
}

export function MeuComponente({
  title,
  variant = "primary",
}: MeuComponenteProps) {
  return (
    <div className={COMMON_STYLES.card}>
      <h2 className={COMMON_STYLES.heading2}>{title}</h2>
    </div>
  );
}
```

---

### Adicionar uma Constante

```typescript
// src/constants/index.ts
export const MEU_VALOR = "valor";
export const MEUS_ITEMS = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" },
];
```

Usar:

```tsx
import { MEU_VALOR, MEUS_ITEMS } from "../constants";
```

---

### Adicionar Uma Função Utility

```typescript
// src/utils/index.ts
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}
```

Usar:

```tsx
import { formatCurrency } from "../utils";

<span>{formatCurrency(100.50)}</span>  // R$ 100,50
```

---

### Adicionar Serviço CRUD

```typescript
// src/services/comment Service.ts
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db, auth } from "../firebase/config";

const commentsRef = collection(db, "comments");

export const addComment = async (text: string) => {
  if (!auth.currentUser) throw new Error("Não autenticado");
  await addDoc(commentsRef, {
    text,
    userId: auth.currentUser.uid,
    createdAt: serverTimestamp(),
  });
};

export const getComments = (callback: (data: any[]) => void) => {
  const q = query(commentsRef, where("userId", "==", auth.currentUser.uid));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
};
```

---

## 📁 Estrutura do Projeto

```
src/
├── App.tsx                    # Componente raiz com rotas
├── main.tsx                   # Entry point
├── index.css                  # Estilos globais Tailwind
│
├── components/                # Componentes reutilizáveis
│   ├── Button.tsx            # Botão com variantes
│   ├── Card.tsx              # Container estilizado
│   ├── FormInput.tsx         # Input com ícones
│   ├── StatusBadge.tsx       # Badge de status
│   ├── Layout.tsx            # Layout principal
│   └── Sidebar.tsx           # Menu lateral
│
├── constants/                # Valores constantes
│   └── index.ts              # Status, estilos, planos, mensagens
│
├── contexts/                 # Context API
│   └── AuthContext.tsx       # Autenticação global
│
├── firebase/                 # Firebase config
│   └── config.ts             # Inicialização do Firebase
│
├── pages/                    # Componentes de página
│   ├── Dashboard.tsx         # Visão geral
│   ├── Projects.tsx          # Gerenciador de projetos
│   ├── Billing.tsx           # Planos
│   ├── Settings.tsx          # Configurações
│   └── auth/
│       ├── Login.tsx
│       ├── Register.tsx
│       └── ForgotPassword.tsx
│
├── services/                 # Lógica de negócio
│   └── projectService.ts     # CRUD de projetos
│
├── types/                    # TypeScript types
│   └── index.ts              # Interfaces do projeto
│
└── utils/                    # Funções auxiliares
    └── index.ts              # Validação, formatação, erro handling
```

---

## 🔑 Conceitos Principais

### 1. Componentes Reutilizáveis

Componentes que são usados em múltiplos lugares:

- **Button**: Botão com 3 variantes (primary, secondary, danger)
- **Card**: Container com estilos padrão
- **FormInput**: Input com ícone integrado
- **StatusBadge**: Badge que mostra status com cor automática

Benefício: Manter consistência visual e facilitar mudanças.

### 2. Constantes Centralizadas

Valores que não mudam e são usados em vários arquivos:

```typescript
PROJECT_STATUS          // "active", "paused", "completed"
PROJECT_STATUS_LABELS   // Tradução dos status
PROJECT_STATUS_STYLES   // Cores e background de cada status
SIDEBAR_MENU_ITEMS      // Itens do menu
BILLING_PLANS           // Planos de preço
COMMON_STYLES           // Classes Tailwind reutilizáveis
ERROR_MESSAGES          // Mensagens de erro
SUCCESS_MESSAGES        // Mensagens de sucesso
```

Benefício: Mudar uma constante afeta todo o projeto.

### 3. Types & Interfaces

Estruturas TypeScript que definem a forma dos dados:

```typescript
Project              // {id, name, status, userId, createdAt}
AuthContextType      // {user, loading}
ApiResponse<T>       // {data, error, success}
```

Benefício: Type safety - TypeScript avisa erros em tempo de desenvolvimento.

### 4. Utilities

Funções auxiliares para tarefas comuns:

```typescript
getAuthErrorMessage()  // Firebase error → mensagem legível
isValidEmail()         // Valida formato email
isValidPassword()      // Valida requisitos de senha
formatDate()           // Formata data do Firestore
getInitials()          // Extrai iniciais do email
cn()                   // Merge de classes CSS
```

Benefício: Reutilizar lógica, evitar duplicação.

### 5. Serviços

Funções que comunicam com Firebase:

```typescript
addProject()           // Criar projeto
getUserProjects()      // Buscar projetos (listener real-time)
updateProject()        // Atualizar projeto
deleteProject()        // Deletar projeto
```

Benefício: Separar lógica de negócio da UI.

### 6. Contextos

Estado global acessível em qualquer componente:

```typescript
AuthContext → {user, loading}  // Dados de autenticação
```

Benefício: Acessar dados do usuário sem "prop drilling".

---

## 🎯 Fluxo para Adicionar Novas Features

### Feature: Adicionar Sistema de Comentários

```
1. TYPES (src/types/index.ts)
   └─ Criar interface Comment

2. CONSTANTS (src/constants/index.ts)
   └─ Adicionar valores/estilos se necessário

3. COMPONENT (src/components/CommentInput.tsx)
   └─ Criar componente FormInput para comentário

4. SERVICE (src/services/commentService.ts)
   └─ addComment, getComments, deleteComment

5. PAGE (src/pages/ProjectDetail.tsx)
   └─ Usar service e componente

6. ROUTE (src/App.tsx)
   └─ Adicionar rota se página nova

7. MENU (src/constants/index.ts)
   └─ Adicionar ao menu se página principal
```

---

## 📚 Documentação Detalhada por Tópico

### [🎨 Componentes Reutilizáveis](./docs/COMPONENTS.md)

- Button com 3 variantes
- Card estilizado
- FormInput com ícones
- StatusBadge automático
- Como criar novo componente

### [📦 Constantes](./docs/CONSTANTS.md)

- PROJECT_STATUS e labels
- SIDEBAR_MENU_ITEMS
- BILLING_PLANS
- COMMON_STYLES
- Como adicionar nova constante

### [🔧 Types & Interfaces](./docs/TYPES.md)

- AuthContextType
- Project
- ApiResponse<T>
- Type safety best practices

### [🛠️ Utilities](./docs/UTILS.md)

- getAuthErrorMessage()
- isValidEmail(), isValidPassword()
- formatDate(), getInitials()
- cn() - merge de classes
- Como adicionar nova utility

### [📡 Serviços & Contextos](./docs/SERVICES_CONTEXTS.md)

- projectService: addProject, getUserProjects, updateProject, deleteProject
- AuthContext: useAuth() hook
- Como criar novo serviço
- Como criar novo contexto

### [🚀 Guia de Implementação](./docs/IMPLEMENTATION_GUIDE.md)

- Exemplo 1: Adicionar campo de tags
- Exemplo 2: Adicionar página de relatórios
- Exemplo 3: Adicionar função ao serviço
- Exemplo 4: Adicionar validação customizada
- Checklist para nova feature
- Troubleshooting comum

---

## 💻 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia dev server em http://localhost:5173

# Compilação
npm run build            # Build para produção

# Linting
npm run lint             # Verifica código com ESLint

# Preview
npm run preview          # Preview da build de produção
```

---

## 🔒 Autenticação

Todas as rotas protegidas usam o contexto de autenticação:

```tsx
import { useAuth } from "./contexts/AuthContext";

export function ProtectedPage() {
  const { user, loading } = useAuth();

  if (loading) return <p>Carregando...</p>;
  if (!user) return <Navigate to="/login" />;

  return <p>Conteúdo protegido</p>;
}
```

---

## 📊 Banco de Dados (Firestore)

### Coleções

```
projects/
├── projectId1
│   ├── name: string
│   ├── description: string
│   ├── status: "active" | "paused" | "completed"
│   ├── userId: string (dono)
│   └── createdAt: timestamp
│
└── projectId2
    └── ...
```

### Segurança (firestore.rules)

```
match /projects/{projectId} {
  allow read: if request.auth.uid == resource.data.userId;
  allow write: if request.auth.uid == resource.data.userId;
}
```

---

## 🎨 Temas e Estilos

O projeto usa **Tailwind CSS** com suporte a **Dark Mode**:

```tsx
// Light mode
<div className="bg-white text-gray-900">Light</div>

// Dark mode
<div className="dark:bg-slate-900 dark:text-white">Dark</div>

// Automático com COMMON_STYLES
<div className={COMMON_STYLES.card}>Card Light & Dark</div>
```

---

## 🚀 Deploy

### Build para Produção

```bash
npm run build
# Gera pasta `dist/` pronta para deploy
```

### Deploy no Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase deploy
```

---

## 📝 Checklist antes de commitar

- [ ] Código segue padrão do projeto
- [ ] Usa componentes/constantes/utils reutilizáveis
- [ ] TypeScript sem erros (`npm run lint`)
- [ ] Build sem erros (`npm run build`)
- [ ] Testado no navegador
- [ ] PR descrito claramente

---

## ❓ FAQ

**P: Onde adiciono um novo tipo/interface?**
R: Em `src/types/index.ts`

**P: Como acesso a autenticação?**
R: Usar hook `useAuth()` dentro de um componente

**P: Posso usar estilos inline?**
R: Evitar. Usar `COMMON_STYLES` ou classes Tailwind

**P: Como valido dados?**
R: Usar funções em `src/utils/index.ts` ou criar novas

**P: Posso adicionar nova dependência?**
R: Sim, via `npm install` e documentar no README

**P: Como contribuir?**
R: Fork → Branch → Commit → Push → PR

---

## 🔗 Links Úteis

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Firebase Docs](https://firebase.google.com/docs)
- [Lucide React Icons](https://lucide.dev)
- [React Router](https://reactrouter.com/docs)

---

## 📞 Suporte

Para dúvidas sobre a documentação ou implementação, consulte:

1. O documento relevante em `docs/`
2. O arquivo `IMPLEMENTATION_GUIDE.md` para exemplos
3. O código existente em `src/` como referência

---

**Última atualização**: 14 de Abril, 2026  
**Versão**: 1.0  
**Status**: ✅ Em Documentação
