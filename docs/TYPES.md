# 🔧 Types & Interfaces

Arquivo: `src/types/index.ts`

Define as estruturas de dados (tipos TypeScript) usadas em todo o projeto.

---

## AuthContextType

Tipo para o contexto de autenticação.

```typescript
export interface AuthContextType {
  user: User | null;           // Usuário Firebase logado ou null
  loading: boolean;            // Flag de carregamento durante auth check
}
```

### Uso

```tsx
import { useAuth } from "../contexts/AuthContext";
import type { AuthContextType } from "../types";

export function Dashboard() {
  const { user, loading }: AuthContextType = useAuth();

  if (loading) return <p>Carregando...</p>;
  if (!user) return <Navigate to="/login" />;

  return <p>Bem-vindo, {user.email}!</p>;
}
```

### Propriedades

#### `user: User | null`
- Objeto do Firebase com informações do usuário autenticado
- `null` se não autenticado
- Propriedades principais:
  - `user.uid` - ID único do usuário
  - `user.email` - Email do usuário
  - `user.displayName` - Nome do usuário (opcional)

#### `loading: boolean`
- `true` enquanto verifica o estado de autenticação
- `false` quando autenticação foi verificada

---

## Project

Tipo para um projeto no sistema.

```typescript
export interface Project {
  id: string;              // ID único no Firestore (não incluir nos dados criados)
  name: string;            // Nome do projeto
  description: string;     // Descrição do projeto
  status: "active" | "paused" | "completed";  // Status do projeto
  userId: string;          // ID do dono do projeto (não incluir nos dados criados)
  createdAt: any;          // Timestamp do Firestore
}
```

### Uso

```tsx
import type { Project } from "../types";
import { ProjectService } from "../services";

// Criar novo projeto (omitir id, userId, createdAt)
const newProject: Omit<Project, "id" | "userId" | "createdAt"> = {
  name: "Novo Projeto",
  description: "Descrição aqui",
  status: "active",
};

await ProjectService.addProject(newProject);

// Atualizar projeto existente
const updates: Partial<Project> = {
  status: "paused",
  description: "Nova descrição",
};

await ProjectService.updateProject(project.id, updates);
```

### Status

| Status | Significado |
|--------|-------------|
| `"active"` | Projeto em andamento |
| `"paused"` | Projeto pausado |
| `"completed"` | Projeto concluído |

---

## ApiResponse<T>

Tipo genérico para respostas da API (pronto para quando integrar backend).

```typescript
export interface ApiResponse<T> {
  data?: T;              // Dados retornados
  error?: string;        // Mensagem de erro se houver
  success: boolean;      // Flag de sucesso
}
```

### Uso

```typescript
import type { ApiResponse, Project } from "../types";

// Simulando resposta de fetch inicial
async function getAllProjects(): Promise<ApiResponse<Project[]>> {
  try {
    const projects = await ProjectService.getAllProjects();
    return {
      data: projects,
      success: true,
    };
  } catch (error) {
    return {
      error: "Erro ao buscar projetos",
      success: false,
    };
  }
}

// Usando a resposta
const response: ApiResponse<Project[]> = await getAllProjects();

if (response.success && response.data) {
  setProjects(response.data);
} else {
  setError(response.error);
}
```

---

## Como Adicionar um Novo Type

1. **Abrir** `src/types/index.ts`
2. **Definir a interface/type**:

```typescript
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  projectId: string;
  createdAt: any;
}
```

3. **Usar em qualquer lugar**:

```tsx
import type { Task } from "../types";

export function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <input type="checkbox" checked={task.completed} />
          {task.title}
        </li>
      ))}
    </ul>
  );
}
```

---

## Type Safety Best Practices

### ✅ Bom - Sempre usar types

```typescript
const handleDelete = async (projectId: string) => {
  const project: Project = await getProject(projectId);
  // TypeScript saberá todas as propriedades: id, name, description, etc
};
```

### ❌ Ruim - Usar `any`

```typescript
const handleDelete = async (projectId: any) => {
  // Sem type safety, fácil cometer erros
};
```

### ✅ Bom - Usar tipos genéricos

```typescript
const [data, setData] = useState<Project[] | null>(null);
const [loading, setLoading] = useState<boolean>(false);
```

### ❌ Ruim - Deixar TypeScript inferir quando não tem certeza

```typescript
const [data, setData] = useState(null);  // Type: null - problemas depois
const [loading, setLoading] = useState(false);  // Type: boolean - OK
```
