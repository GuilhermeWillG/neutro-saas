# 🎨 Componentes Reutilizáveis

Componentes React que são utilizados em múltiplas páginas do projeto.

## Button Component

### Localização
```
src/components/Button.tsx
```

### Descrição
Botão estilizado com suporte a 3 variantes: `primary`, `secondary` e `danger`. Herda todos os atributos HTML padrão de um `<button>`.

### Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `variant` | `"primary" \| "secondary" \| "danger"` | `"primary"` | Estilo do botão |
| `fullWidth` | `boolean` | `false` | Se deve ocupar 100% de largura |
| `disabled` | `boolean` | `false` | Se o botão está desabilitado |
| `className` | `string` | `""` | Classes customizadas adicionais |
| `children` | `React.ReactNode` | **Obrigatório** | Conteúdo do botão |

### Variantes

#### Primary (Padrão)
```tsx
<Button variant="primary">
  Salvar
</Button>
```
Aparência: Azul com hover mais escuro. Usado para ações principais.

#### Secondary
```tsx
<Button variant="secondary" disabled>
  Plano Atual
</Button>
```
Aparência: Cinza. Usado para ações secundárias ou botões inativos.

#### Danger
```tsx
<Button variant="danger" type="button" onClick={handleDelete}>
  Deletar
</Button>
```
Aparência: Vermelho ao hover. Usado para ações destrutivas.

### Exemplo de Uso Completo

```tsx
import { Button } from "../components/Button";

function MyComponent() {
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      // Salvar dados
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={handleSave} disabled={loading} fullWidth>
        {loading ? "Salvando..." : "Salvar alterações"}
      </Button>
    </div>
  );
}
```

---

## Card Component

### Localização
```
src/components/Card.tsx
```

### Descrição
Container estilizado com bordas, sombras e espaçamento padrão. Substitui o uso repetido de `div` com classes Tailwind.

### Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `children` | `React.ReactNode` | **Obrigatório** | Conteúdo do card |
| `className` | `string` | `""` | Classes adicionais |

### Estilos Padrão
- Fundo: Branco em light mode, `slate-900` em dark mode
- Bordas: 1px `slate-200` light / `slate-800` dark
- Padding: `p-8` (32px)
- Border Radius: `rounded-3xl`
- Sombra: `shadow-sm`

### Exemplo de Uso

```tsx
import { Card } from "../components/Card";

export function Dashboard() {
  return (
    <Card>
      <h2 className="text-2xl font-semibold mb-4">Meus Projetos</h2>
      <p>Conteúdo do dashboard aqui</p>
    </Card>
  );
}

// Com classes adicionais
export function HighlightedCard() {
  return (
    <Card className="border-blue-600">
      Conteúdo destacado
    </Card>
  );
}
```

---

## FormInput Component

### Localização
```
src/components/FormInput.tsx
```

### Descrição
Input de formulário com suporte a labels, ícones integrados (via Lucide React) e estilos padronizados.

### Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `label` | `string` | `undefined` | Texto do label |
| `type` | `string` | `"text"` | Tipo do input |
| `placeholder` | `string` | `undefined` | Texto placeholder |
| `value` | `string` | **Obrigatório** | Valor atual |
| `onChange` | `(e: ChangeEvent<HTMLInputElement>) => void` | **Obrigatório** | Handler de mudança |
| `icon` | `LucideIcon` | `undefined` | Ícone Lucide para exibir |
| `required` | `boolean` | `false` | Se o campo é obrigatório |
| `className` | `string` | `""` | Classes adicionais |

### Exemplo de Uso

```tsx
import { FormInput } from "../components/FormInput";
import { Mail, Lock } from "lucide-react";
import { useState } from "react";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <FormInput
        label="Email"
        type="email"
        placeholder="seu@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={Mail}
        required
      />

      <FormInput
        label="Senha"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        icon={Lock}
        required
        className="mt-6"
      />
    </>
  );
}
```

---

## StatusBadge Component

### Localização
```
src/components/StatusBadge.tsx
```

### Descrição
Badge que exibe o status de um projeto com cores e labels automáticos. Os estilos vêm das constantes centralizadas.

### Props

| Prop | Tipo | Descrição |
|------|------|-----------|
| `status` | `"active" \| "paused" \| "completed"` | Status do projeto |

### Cores por Status

| Status | Cor de Fundo | Cor de Texto | Label |
|--------|-------------|-------------|-------|
| `active` | Verde | Verde escuro | "Ativo" |
| `paused` | Amarelo | Amarelo escuro | "Pausado" |
| `completed` | Cinza | Cinza escuro | "Concluído" |

### Exemplo de Uso

```tsx
import { StatusBadge } from "../components/StatusBadge";

export function ProjectRow({ project }) {
  return (
    <tr>
      <td>{project.name}</td>
      <td>{project.description}</td>
      <td>
        <StatusBadge status={project.status} />
      </td>
    </tr>
  );
}

// Sem necessidade de passar label ou estilos manualmente!
// Tudo é gerenciado pela constante PROJECT_STATUS_STYLES
```

---

## Componentes de Layout

### Layout Component
```
src/components/Layout.tsx
```

Componente que envolve as rotas protegidas, exibindo Sidebar + conteúdo principal.

```tsx
<Layout>
  <Outlet />  {/* Páginas protegidas são renderizadas aqui */}
</Layout>
```

### Sidebar Component
```
src/components/Sidebar.tsx
```

Menu lateral com links de navegação, perfil do usuário e botão de logout.

---

## Como Adicionar um Novo Componente Reutilizável

1. **Criar arquivo** em `src/components/MeuComponente.tsx`
2. **Definir interface de props** claramente tipada
3. **Usar constantes** do `src/constants/index.ts` para estilos
4. **Exportar como named export**: `export function MeuComponente(...)`
5. **Atualizar esta documentação**

Exemplo:

```tsx
// src/components/Alert.tsx
import { COMMON_STYLES } from "../constants";

interface AlertProps {
  variant: "info" | "warning" | "error" | "success";
  message: string;
  onClose?: () => void;
}

export function Alert({ variant, message, onClose }: AlertProps) {
  const colors = {
    info: "bg-blue-100 text-blue-700",
    warning: "bg-yellow-100 text-yellow-700",
    error: "bg-red-100 text-red-700",
    success: "bg-green-100 text-green-700",
  };

  return (
    <div className={`${colors[variant]} p-4 rounded-lg flex justify-between`}>
      <p>{message}</p>
      {onClose && <button onClick={onClose}>✕</button>}
    </div>
  );
}
```
