# 📡 Serviços & Contextos

## Serviços - Lógica de Negócio

Arquivo: `src/services/projectService.ts`

Serviços contêm toda a lógica de comunicação com o Firebase (CRUD operations, queries, etc).

---

## projectService

Gerencia operações CRUD com projetos no Firestore.

### addProject

Cria um novo projeto no Firestore.

```typescript
export const addProject = async (
  data: Omit<Project, "id" | "userId" | "createdAt">
): Promise<void>
```

#### Parâmetros

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `data` | `Omit<Project, "id" \| "userId" \| "createdAt">` | Dados do projeto (sem id, userId, createdAt) |

#### O que faz
- Verifica se usuário está autenticado
- Adiciona automaticamente `userId` do usuário logado
- Adiciona `createdAt` com timestamp do servidor
- Insere no Firestore

#### Exemplo de Uso

```tsx
import { addProject } from "../services/projectService";
import { useState } from "react";

export function CreateProject() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Não precisa passar id, userId, createdAt
      await addProject({
        name,
        description,
        status: "active",  // Starts as active
      });

      // Sucesso! Limpar form
      setName("");
      setDescription("");
      alert("Projeto criado!");
    } catch (error) {
      alert("Erro ao criar projeto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleCreate}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nome do projeto"
        required
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descrição"
        required
      />
      <button disabled={loading}>
        {loading ? "Criando..." : "Criar Projeto"}
      </button>
    </form>
  );
}
```

---

### getUserProjects

Busca todos os projetos do usuário logado em tempo real (listener).

```typescript
export const getUserProjects = (
  callback: (projects: Project[]) => void
): (() => void)
```

#### Parâmetros

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `callback` | `(projects: Project[]) => void` | Função chamada quando projetos mudam |

#### Retorno

`() => void` - Função de desinscrição (call para parar de ouvir mudanças)

#### O que faz
- Verifica se usuário está autenticado
- Cria uma query Firestore filtrando por `userId`
- Usa `onSnapshot` para ouvir mudanças em tempo real
- Chama callback sempre que há mudanças
- Retorna função para desinscrever

#### Exemplo de Uso

```tsx
import { getUserProjects } from "../services/projectService";
import type { Project } from "../types";
import { useEffect, useState } from "react";

export function ProjectsList() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    // Subscribe aos projetos do usuário
    const unsubscribe = getUserProjects((data) => {
      setProjects(data);
    });

    // Cleanup: desinscrever quando componente é desmontado
    return () => unsubscribe();
  }, []);

  return (
    <ul>
      {projects.map((project) => (
        <li key={project.id}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <span>{project.status}</span>
        </li>
      ))}
    </ul>
  );
}
```

#### Por que usar Listener em vez de fetch único?

| Aspecto | Listener (onSnapshot) | Fetch uno |
|--------|----------------------|-----------|
| Atualização | Em tempo real | Só quando você chama |
| Performance | Otimizado pelo Firebase | Mais requisições |
| Caso de uso | Dashboard, listas dinâmicas | Dados estáticos |

---

### updateProject

Atualiza campos de um projeto existente.

```typescript
export const updateProject = async (
  id: string,
  data: Partial<Project>
): Promise<void>
```

#### Parâmetros

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `id` | `string` | ID do projeto no Firestore |
| `data` | `Partial<Project>` | Campos a atualizar (só o que mudar) |

#### O que faz
- Atualiza apenas os campos fornecidos (não substitui documento inteiro)
- Preserva campos não fornecidos

#### Exemplo de Uso

```tsx
import { updateProject } from "../services/projectService";
import { PROJECT_STATUS } from "../constants";

// Pausar um projeto
await updateProject(projectId, {
  status: PROJECT_STATUS.PAUSED,
});

// Só atualizar nome
await updateProject(projectId, {
  name: "Novo Nome",
});

// Atualizar múltiplos campos
await updateProject(projectId, {
  status: PROJECT_STATUS.COMPLETED,
  description: "Projeto finalizado com sucesso",
});
```

---

### deleteProject

Deleta um projeto do Firestore.

```typescript
export const deleteProject = async (id: string): Promise<void>
```

#### Parâmetros

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `id` | `string` | ID do projeto a deletar |

#### Exemplo de Uso

```tsx
import { deleteProject } from "../services/projectService";
import { ERROR_MESSAGES } from "../constants";

export function ProjectRow({ project }) {
  const handleDelete = async () => {
    if (!confirm(ERROR_MESSAGES.DELETE_CONFIRMATION)) return;

    try {
      await deleteProject(project.id);
      alert("Projeto deletado");
    } catch (error) {
      alert("Erro ao deletar");
    }
  };

  return (
    <tr>
      <td>{project.name}</td>
      <td>
        <button onClick={handleDelete} className="text-red-600">
          Deletar
        </button>
      </td>
    </tr>
  );
}
```

---

## Contextos - Estado Global

Arquivo: `src/contexts/AuthContext.tsx`

Contextos usam Context API do React para gerenciar estado global acessível em qualquer componente.

---

## AuthContext

Gerencia autenticação do usuário em toda a aplicação.

### AuthProvider Component

Provedor que envolve a aplicação e fornece dados de autenticação.

```tsx
import { AuthProvider } from "./contexts/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Todas as rotas e componentes aqui têm acesso a useAuth() */}
      </BrowserRouter>
    </AuthProvider>
  );
}
```

#### O que faz
- Inicializa listener do Firebase `onAuthStateChanged`
- Monitora mudanças de autenticação
- Fornece `user` e `loading` via Context

---

### useAuth Hook

Hook para acessar dados de autenticação em qualquer componente.

```typescript
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }
  return context;
};
```

#### Retorna

```typescript
{
  user: User | null,      // Usuário Firebase ou null
  loading: boolean        // True enquanto verifica auth
}
```

#### Exemplo de Uso

```tsx
import { useAuth } from "../contexts/AuthContext";

export function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Verificando autenticação...</p>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <h1>Bem-vindo, {user.email}!</h1>
      <p>Você está logado</p>
    </div>
  );
}
```

---

### ProtectedRoute Component

Componente que protege rotas, redirecionando usuários não autenticados para login.

```tsx
import { useAuth } from "./contexts/AuthContext";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Uso em rotas
<Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/projects" element={<Projects />} />
</Route>
```

---

## Como Criar um Novo Serviço

Exemplo: Criar `commentService.ts` para gerenciar comentários

```typescript
// src/services/commentService.ts
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db, auth } from "../firebase/config";

export interface Comment {
  id: string;
  projectId: string;
  text: string;
  authorId: string;
  authorEmail: string;
  createdAt: any;
}

const commentsRef = collection(db, "comments");

// Adicionar comentário
export const addComment = async (
  projectId: string,
  text: string
): Promise<void> => {
  if (!auth.currentUser) throw new Error("Usuário não autenticado");

  await addDoc(commentsRef, {
    projectId,
    text,
    authorId: auth.currentUser.uid,
    authorEmail: auth.currentUser.email,
    createdAt: serverTimestamp(),
  });
};

// Buscar comentários em tempo real
export const getProjectComments = (
  projectId: string,
  callback: (comments: Comment[]) => void
) => {
  const q = query(commentsRef, where("projectId", "==", projectId));
  return onSnapshot(q, (snapshot) => {
    const comments = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Comment[];
    callback(comments);
  });
};

// Deletar comentário
export const deleteComment = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, "comments", id));
};
```

---

## Como Criar um Novo Contexto

Exemplo: Criar `NotificationContext` para notificações globais

```typescript
// src/contexts/NotificationContext.tsx
import { createContext, useContext, useState, ReactNode } from "react";

export interface Notification {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

interface NotificationContextType {
  notifications: Notification[];
  showNotification: (type: Notification["type"], message: string) => void;
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const showNotification = (type: Notification["type"], message: string) => {
    const id = Date.now().toString();
    setNotifications((prev) => [...prev, { id, type, message }]);

    // Auto-remove após 3 segundos
    setTimeout(() => removeNotification(id), 3000);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <NotificationContext.Provider
      value={{ notifications, showNotification, removeNotification }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotification deve ser usado dentro de NotificationProvider"
    );
  }
  return context;
};
```

Usar:

```tsx
import { useNotification } from "../contexts/NotificationContext";

export function MyComponent() {
  const { showNotification } = useNotification();

  const handleSave = async () => {
    try {
      await saveData();
      showNotification("success", "Dados salvos com sucesso!");
    } catch (error) {
      showNotification("error", "Erro ao salvar dados");
    }
  };

  return <button onClick={handleSave}>Salvar</button>;
}
```
