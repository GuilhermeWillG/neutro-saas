# ⚡ Referência Rápida (Cheatsheet)

Snippets de código prontos para copiar e colar.

---

## 🔐 Autenticação

### Acessar usuário autenticado

```typescript
import { useAuth } from "../contexts/AuthContext";

export function MyComponent() {
  const { user, loading } = useAuth();
  
  if (loading) return <p>Carregando...</p>;
  if (!user) return <p>Não autenticado</p>;
  
  return <p>Olá {user.email}!</p>;
}
```

### Fazer logout

```typescript
import { auth } from "../firebase/config";

const handleLogout = async () => {
  await auth.signOut();
  // Usuário redirecionará automaticamente para /login
};
```

---

## 📦 Componentes

### Button

```typescript
import { Button } from "../components/Button";

// Primary (padrão)
<Button onClick={handleSave}>Salvar</Button>

// Secondary
<Button variant="secondary">Cancelar</Button>

// Danger
<Button variant="danger" onClick={handleDelete}>Deletar</Button>

// Full width
<Button fullWidth>Ação em largura cheia</Button>

// Desabilitado
<Button disabled={loading}>{loading ? "Carregando..." : "Enviar"}</Button>
```

### Card

```typescript
import { Card } from "../components/Card";

<Card>
  <h2>Título</h2>
  <p>Conteúdo aqui</p>
</Card>

// Com classes adicionais
<Card className="border-blue-600">Conteúdo</Card>
```

### FormInput

```typescript
import { FormInput } from "../components/FormInput";
import { Mail, Lock } from "lucide-react";
import { useState } from "react";

const [email, setEmail] = useState("");

<FormInput
  label="Email"
  type="email"
  placeholder="seu@email.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  icon={Mail}
  required
/>

// Com ícone Lock
<FormInput
  label="Senha"
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  icon={Lock}
/>
```

### StatusBadge

```typescript
import { StatusBadge } from "../components/StatusBadge";

// Status é "active", "paused" ou "completed"
<StatusBadge status="active" />
<StatusBadge status="paused" />
<StatusBadge status="completed" />
```

---

## 📦 Constantes

### Usar status de projeto

```typescript
import { PROJECT_STATUS, PROJECT_STATUS_LABELS } from "../constants";

// Valores
if (project.status === PROJECT_STATUS.ACTIVE) { ... }

// Labels traduzidos
const label = PROJECT_STATUS_LABELS[project.status];
// "Ativo", "Pausado" ou "Concluído"
```

### Usar menu items

```typescript
import { SIDEBAR_MENU_ITEMS } from "../constants";

{SIDEBAR_MENU_ITEMS.map((item) => (
  <NavLink key={item.path} to={item.path}>
    <item.icon />
    <span>{item.label}</span>
  </NavLink>
))}
```

### Usar planos de preço

```typescript
import { BILLING_PLANS } from "../constants";

{BILLING_PLANS.map((plan) => (
  <Card key={plan.id}>
    <h3>{plan.name}</h3>
    <p>R${plan.price}{plan.period}</p>
    <ul>
      {plan.features.map((f) => <li>{f}</li>)}
    </ul>
  </Card>
))}
```

### Usar estilos comuns

```typescript
import { COMMON_STYLES } from "../constants";

<h1 className={COMMON_STYLES.heading1}>Título Grande</h1>
<h2 className={COMMON_STYLES.heading2}>Título Médio</h2>
<p className={COMMON_STYLES.textMuted}>Texto cinzento</p>

// Combinar com Tailwind
<div className={`${COMMON_STYLES.card} p-4`}>Card com padding extra</div>
```

### Usar mensagens

```typescript
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "../constants";

setError(ERROR_MESSAGES.AUTH_FAILED);
alert(SUCCESS_MESSAGES.SETTINGS_SAVED);
```

---

## 🛠️ Utilities

### Validar email

```typescript
import { isValidEmail } from "../utils";

if (!isValidEmail(email)) {
  setError("Email inválido");
}
```

### Validar senha

```typescript
import { isValidPassword } from "../utils";

if (!isValidPassword(password)) {
  setError("Mínimo 6 caracteres");
}
```

### Traduzir erro Firebase

```typescript
import { getAuthErrorMessage } from '../utils';

try {
  await signInWithEmailAndPassword(auth, email, password);
} catch (err: any) {
  const message = getAuthErrorMessage(err);
  setError(message);  // "Email inválido", "Usuário não encontrado", etc
}
```

### Formatar data

```typescript
import { formatDate } from "../utils";

<span>{formatDate(project.createdAt)}</span>
// "14/04/2026"
```

### Extrair iniciais

```typescript
import { getInitials } from "../utils";

const initials = getInitials(user?.email || "");
<div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
  {initials}  {/* "J" */}
</div>
```

---

## 📡 Serviços

### Adicionar projeto

```typescript
import { addProject } from "../services/projectService";

const handleCreate = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    await addProject({
      name,
      description,
      status: "active",
    });
    alert("Projeto criado!");
  } catch (error) {
    alert("Erro ao criar");
  }
};
```

### Buscar projetos (tempo real)

```typescript
import { getUserProjects } from "../services/projectService";
import { useEffect, useState } from "react";

export function MyProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Subscribe
    const unsubscribe = getUserProjects((data) => {
      setProjects(data);
    });

    // Cleanup: desinscrever
    return () => unsubscribe();
  }, []);

  return (
    <div>
      {projects.map((p) => (
        <div key={p.id}>{p.name}</div>
      ))}
    </div>
  );
}
```

### Atualizar projeto

```typescript
import { updateProject } from "../services/projectService";

// Atualizar um campo
await updateProject(projectId, { 
  status: "paused" 
});

// Atualizar múltiplos campos
await updateProject(projectId, {
  status: "completed",
  name: "Novo Nome",
});
```

### Deletar projeto

```typescript
import { deleteProject } from "../services/projectService";
import { ERROR_MESSAGES } from "../constants";

const handleDelete = async (id: string) => {
  if (!confirm(ERROR_MESSAGES.DELETE_CONFIRMATION)) return;
  
  try {
    await deleteProject(id);
    alert("Projeto deletado");
  } catch {
    alert("Erro ao deletar");
  }
};
```

---

## 📄 Estrutura de Página Padrão

```typescript
import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { getUserProjects } from "../services/projectService";
import type { Project } from "../types";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { COMMON_STYLES } from "../constants";

export default function MyPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = getUserProjects((data) => {
      setProjects(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  const handleAction = async () => {
    try {
      // Lógica
    } catch (error) {
      console.error("Erro:", error);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className={COMMON_STYLES.heading1}>Minha Página</h1>

      {loading && <p>Carregando...</p>}
      
      {!loading && projects.length === 0 && (
        <p className={COMMON_STYLES.textMuted}>Nenhum projeto encontrado</p>
      )}

      {!loading && projects.length > 0 && (
        <Card>
          <h2 className={COMMON_STYLES.heading2}>Projetos</h2>
          {projects.map((project) => (
            <div key={project.id}>
              <p>{project.name}</p>
              <Button onClick={handleAction}>Ação</Button>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
```

---

## 🎨 Formulário Típico

```typescript
import { useState } from "react";
import { FormInput } from "../components/FormInput";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { isValidEmail } from "../utils";

export function MyForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!isValidEmail(email)) {
      setError("Email inválido");
      return;
    }

    setLoading(true);

    try {
      // Fazer algo
      alert("Sucesso!");
      setEmail("");
    } catch {
      setError("Erro ao salvar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <FormInput
          label="Email"
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Button type="submit" disabled={loading} fullWidth>
          {loading ? "Salvando..." : "Salvar"}
        </Button>
      </form>
    </Card>
  );
}
```

---

## 📲 Componente com Lista

```typescript
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { getUserProjects, deleteProject } from "../services/projectService";
import type { Project } from "../types";
import { StatusBadge } from "../components/StatusBadge";
import { ERROR_MESSAGES } from "../constants";

export function ProjectsList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = getUserProjects((data) => {
      setProjects(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm(ERROR_MESSAGES.DELETE_CONFIRMATION)) return;

    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Erro ao deletar");
    }
  };

  if (loading) return <p>Carregando...</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b">
            <th className="text-left p-4">Nome</th>
            <th className="text-left p-4">Descrição</th>
            <th className="text-left p-4">Status</th>
            <th className="text-left p-4">Ações</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id} className="border-b hover:bg-gray-50">
              <td className="p-4 font-medium">{project.name}</td>
              <td className="p-4 text-gray-600">{project.description}</td>
              <td className="p-4">
                <StatusBadge status={project.status} />
              </td>
              <td className="p-4">
                <button
                  onClick={() => handleDelete(project.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 size={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {projects.length === 0 && (
        <p className="text-center text-gray-500 py-8">Nenhum projeto encontrado</p>
      )}
    </div>
  );
}
```

---

## 🔄 Modal/Dialog Padrão

```typescript
import { useState } from "react";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { FormInput } from "../components/FormInput";

export function DeleteModal({ title, onConfirm, onCancel }: DeleteModalProps) {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
    } catch (error) {
      alert("Erro");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="fixed inset-0 flex items-center justify-center bg-black/50 rounded-none">
      <Card>
        <h2 className="text-lg font-bold">{title}</h2>

        <div className="mt-6 flex gap-3">
          <Button
            variant="secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancelar
          </Button>

          <Button
            variant="danger"
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading ? "Deletando..." : "Deletar"}
          </Button>
        </div>
      </Card>
    </Card>
  );
}
```

---

## ♿ Padrões Acessibilidade

```typescript
// ✅ Bom
<label htmlFor="email">Email</label>
<input id="email" type="email" aria-label="Email do usuário" />

// Usar FormInput que já tem label
<FormInput label="Email" value={email} onChange={...} />

// ✅ Botões com aria-label
<button aria-label="Deletar projeto"><Trash2 /></button>

// ✅ Alt text em imagens
<img src="logo.png" alt="Logo da empresa" />
```

---

## 🐛 Debug & Troubleshooting

### Console logs úteis

```typescript
// Ver objeto do usuário
const { user } = useAuth();
console.log("Usuário:", user);

// Ver dados do projeto
console.log("Projetos:", projects);

// Ver Firebase error
try {
  await someOperation();
} catch (err: any) {
  console.error("Erro Firebase:", err.code, err.message);
}
```

### Verificar se componente re-renderiza

```typescript
useEffect(() => {
  console.log("Component mounted or dependencies changed");
}, [projects]); // Dependencies
```

### Verificar listeners sendo destruídos

```typescript
useEffect(() => {
  console.log("Subscribe");
  const unsub = getUserProjects(setData);

  return () => {
    console.log("Unsubscribe");
    unsub();
  };
}, []);
```

---

## 📋 Comandos Úteis

```bash
# Check de lint
npm run lint

# Build para produção
npm run build

# Dev server
npm run dev

# Verificar tipos TypeScript
npx tsc --noEmit
```

---

**Última atualização**: 14 de Abril, 2026
