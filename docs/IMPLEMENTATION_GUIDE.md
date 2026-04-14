# 🚀 Guia de Implementação de Novas Features

Este guia mostra passo a passo como adicionar novas funcionalidades ao NeutroSaaS.

---

## Exemplo 1: Adicionar Campo "Tags" aos Projetos

Vamos adicionar um sistema de tags/etiquetas aos projetos.

### Passo 1: Atualizar Type

```typescript
// src/types/index.ts

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "completed";
  userId: string;
  createdAt: any;
  tags: string[];  // ← NOVO
}
```

### Passo 2: Atualizar Constantes (se necessário)

```typescript
// src/constants/index.ts

export const TAG_COLORS = {
  urgent: { bg: "bg-red-100", text: "text-red-700" },
  feature: { bg: "bg-blue-100", text: "text-blue-700" },
  bug: { bg: "bg-yellow-100", text: "text-yellow-700" },
  improvement: { bg: "bg-green-100", text: "text-green-700" },
};
```

### Passo 3: Criar Novo Componente

```typescript
// src/components/TagInput.tsx
import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "./Button";

interface TagInputProps {
  tags: string[];
  onTagsChange: (tags: string[]) => void;
}

export function TagInput({ tags, onTagsChange }: TagInputProps) {
  const [input, setInput] = useState("");

  const handleAddTag = () => {
    if (input.trim() && !tags.includes(input)) {
      onTagsChange([...tags, input]);
      setInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    onTagsChange(tags.filter((t) => t !== tag));
  };

  return (
    <div>
      <label className="block text-sm font-medium mb-2">Tags</label>
      
      <div className="flex gap-2 mb-3 flex-wrap">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center gap-2"
          >
            {tag}
            <button onClick={() => handleRemoveTag(tag)}>
              <X size={16} />
            </button>
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
          placeholder="Adicionar tag..."
          className="flex-1 px-3 py-2 border rounded"
        />
        <Button onClick={handleAddTag} variant="secondary">
          Adicionar
        </Button>
      </div>
    </div>
  );
}
```

### Passo 4: Atualizar Serviço

O `projectService.ts` já funciona! Porque usa `Partial<Project>` no update:

```typescript
// Já funciona automaticamente
await updateProject(projectId, {
  tags: [...project.tags, "novo-tag"],
});
```

### Passo 5: Usar em Página

```typescript
// src/pages/Projects.tsx
import { TagInput } from "../components/TagInput";
import type { Project } from "../types";

export function EditProject({ project }: { project: Project }) {
  const [tags, setTags] = useState(project.tags || []);

  const handleSave = async () => {
    await updateProject(project.id, { tags });
  };

  return (
    <Card>
      <TagInput tags={tags} onTagsChange={setTags} />
      <Button onClick={handleSave}>Salvar</Button>
    </Card>
  );
}
```

---

## Exemplo 2: Adicionar Nova Página de Relatório

Vamos criar uma página de relatórios com gráficos.

### Passo 1: Criar Página

```typescript
// src/pages/Reports.tsx
import { useEffect, useState } from "react";
import { getUserProjects } from "../services/projectService";
import type { Project } from "../types";
import { Card } from "../components/Card";
import { COMMON_STYLES } from "../constants";

export default function Reports() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const unsubscribe = getUserProjects(setProjects);
    return unsubscribe;
  }, []);

  // Calcular estatísticas
  const activeCount = projects.filter((p) => p.status === "active").length;
  const pausedCount = projects.filter((p) => p.status === "paused").length;
  const completedCount = projects.filter(
    (p) => p.status === "completed"
  ).length;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className={COMMON_STYLES.heading1}>Relatórios</h1>

      <div className="grid grid-cols-3 gap-6 mt-8">
        <Card>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600">{activeCount}</div>
            <p className={COMMON_STYLES.textMuted}>Projetos Ativos</p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-600">
              {pausedCount}
            </div>
            <p className={COMMON_STYLES.textMuted}>Projetos Pausados</p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600">
              {completedCount}
            </div>
            <p className={COMMON_STYLES.textMuted}>Projetos Concluídos</p>
          </div>
        </Card>
      </div>

      <Card className="mt-8">
        <h2 className={COMMON_STYLES.heading2}>Progresso</h2>
        <div className="mt-6 space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span>Taxa de Conclusão</span>
              <span className="font-semibold">
                {Math.round((completedCount / projects.length) * 100) || 0}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full"
                style={{
                  width: `${(completedCount / projects.length) * 100 || 0}%`,
                }}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
```

### Passo 2: Adicionar Rota

```typescript
// src/App.tsx
import Reports from "./pages/Reports";

<Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/projects" element={<Projects />} />
  <Route path="/reports" element={<Reports />} />  {/* ← NOVO */}
  <Route path="/billing" element={<Billing />} />
  <Route path="/settings" element={<Settings />} />
</Route>
```

### Passo 3: Adicionar ao Menu

```typescript
// src/constants/index.ts
import { BarChart3 } from "lucide-react";

export const SIDEBAR_MENU_ITEMS = [
  { icon: Home, label: "Dashboard", path: "/dashboard" },
  { icon: FolderOpen, label: "Projetos", path: "/projects" },
  { icon: BarChart3, label: "Relatórios", path: "/reports" },  // ← NOVO
  { icon: CreditCard, label: "Assinatura", path: "/billing" },
  { icon: Settings, label: "Configurações", path: "/settings" },
];
```

---

## Exemplo 3: Adicionar Nova Função ao Serviço

Vamos adicionar função para buscar projetos por status.

```typescript
// src/services/projectService.ts
import { PROJECT_STATUS } from "../constants";

// Nova função
export const getProjectsByStatus = (
  status: typeof PROJECT_STATUS[keyof typeof PROJECT_STATUS],
  callback: (projects: Project[]) => void
) => {
  if (!auth.currentUser) return () => {};

  const q = query(
    projectsRef,
    where("userId", "==", auth.currentUser.uid),
    where("status", "==", status)  // ← Filter por status
  );

  return onSnapshot(q, (snapshot) => {
    const projects = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Project[];
    callback(projects);
  });
};
```

Usar:

```typescript
import { getProjectsByStatus } from "../services/projectService";
import { PROJECT_STATUS } from "../constants";

export function ActiveProjects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    // Buscar apenas projetos ativos
    const unsubscribe = getProjectsByStatus(PROJECT_STATUS.ACTIVE, setProjects);
    return unsubscribe;
  }, []);

  return (
    <div>
      <h2>Projetos Ativos ({projects.length})</h2>
      {projects.map((p) => (
        <p key={p.id}>{p.name}</p>
      ))}
    </div>
  );
}
```

---

## Exemplo 4: Adicionar Validação Customizada

```typescript
// src/utils/index.ts

export function validateProjectName(name: string): string | null {
  if (!name) return "Nome é obrigatório";
  if (name.length < 3) return "Nome deve ter no mínimo 3 caracteres";
  if (name.length > 50) return "Nome deve ter no máximo 50 caracteres";
  return null;  // Válido
}

export function validateDescription(desc: string): string | null {
  if (desc.length > 500) return "Descrição muito longa";
  return null;
}
```

Usar:

```typescript
import { validateProjectName, validateDescription } from "../utils";

export function CreateProject() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    description?: string;
  }>({});

  const handleSave = async () => {
    const newErrors: typeof errors = {};

    const nameError = validateProjectName(name);
    if (nameError) newErrors.name = nameError;

    const descError = validateDescription(description);
    if (descError) newErrors.description = descError;

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    // Criar projeto
    await addProject({ name, description, status: "active" });
  };

  return (
    <div>
      <FormInput
        label="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {errors.name && <p className="text-red-600">{errors.name}</p>}

      <FormInput
        label="Descrição"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      {errors.description && (
        <p className="text-red-600">{errors.description}</p>
      )}

      <Button onClick={handleSave}>Criar</Button>
    </div>
  );
}
```

---

## Checklist para Adicionar Nova Feature

- [ ] **Type**: Atualizar interface em `src/types/index.ts`
- [ ] **Constants**: Adicionar constantes necessárias em `src/constants/index.ts`
- [ ] **Component**: Criar novo componente em `src/components/` se necessário
- [ ] **Service**: Adicionar funções em `src/services/projectService.ts`
- [ ] **Utility**: Adicionar helpers em `src/utils/index.ts` se necessário
- [ ] **Page**: Criar/atualizar página em `src/pages/`
- [ ] **Route**: Adicionar rota em `src/App.tsx`
- [ ] **Menu**: Adicionar item ao menu se é página principal
- [ ] **Test**: Testar no navegador
- [ ] **Lint**: Executar `npm run lint` sem erros
- [ ] **Build**: Executar `npm run build` com sucesso
- [ ] **Documentação**: Atualizar documentação

---

## Troubleshooting Comum

### Erro: "useAuth deve ser usado dentro de AuthProvider"

**Problema**: Componente usa `useAuth()` mas não está dentro de `<AuthProvider>`.

**Solução**: Verificar que `AuthProvider` envolve a aplicação em `main.tsx`.

### Erro: "Cannot read property 'uid' of null"

**Problema**: Tentando acessar `auth.currentUser.uid` quando usuário não está logado.

**Solução**: Adicionar verificação:

```typescript
if (!auth.currentUser) throw new Error("Usuário não autenticado");
```

### Dados não atualizam em tempo real

**Problema**: Usando `addProject` / `updateProject` / `deleteProject` mas a UI não atualiza.

**Solução**: Ter certeza que está usando `useEffect` com `getUserProjects`:

```typescript
useEffect(() => {
  const unsub = getUserProjects(setProjects);
  return unsub;  // Cleanup
}, []);
```

---

## Best Practices

### ✅ DRY - Não Repetir Código

```typescript
// ✅ Bom - Usar componentes reutilizáveis
<FormInput label="nome" value={name} onChange={...} />

// ❌ Ruim - Repetir HTML
<label>Nome</label>
<input value={name} onChange={...} />
```

### ✅ Use Tipos

```typescript
// ✅ Bom
const [projects, setProjects] = useState<Project[]>([]);

// ❌ Ruim
const [projects, setProjects] = useState([]); // Type: never[]
```

### ✅ Centralize Valores

```typescript
// ✅ Bom
import { ERROR_MESSAGES } from "../constants";
setError(ERROR_MESSAGES.ACCOUNT_CREATE_ERROR);

// ❌ Ruim
setError("Erro ao criar conta. Tente outro email.");
```

### ✅ Valide Dados

```typescript
// ✅ Bom
if (!validateProjectName(name)) return;
await addProject({ name, description, status: "active" });

// ❌ Ruim
await addProject({ name, description, status: "active" });
```
