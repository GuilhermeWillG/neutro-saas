# 🛠️ Utilities

Arquivo: `src/utils/index.ts`

Funções auxiliares reutilizáveis para tarefas comuns (validação, formatação, tratamento de erro).

---

## getAuthErrorMessage(error: any): string

Traduz erros do Firebase Authentication para mensagens legíveis em português.

### Descrição
Recebe um erro do Firebase e retorna uma mensagem amigável ao usuário em português.

### Parâmetros

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `error` | `any` | Objeto de erro do Firebase |

### Retorno

`string` - Mensagem de erro traduzida

### Códigos de Erro Suportados

| Código Firebase | Mensagem Traduzida |
|----------------|--------------------|
| `auth/invalid-email` | Email inválido |
| `auth/user-not-found` | Usuário não encontrado |
| `auth/wrong-password` | Senha incorreta |
| `auth/email-already-in-use` | Email já está em uso |
| `auth/weak-password` | Senha muito fraca |
| `auth/user-disabled` | Usuário desativado |
| `auth/too-many-requests` | Muitas tentativas. Tente novamente mais tarde |
| Outro | Erro desconhecido. Tente novamente. |

### Exemplo de Uso

```tsx
import { signInWithEmailAndPassword } from "firebase/auth";
import { getAuthErrorMessage } from "../utils";
import { auth } from "../firebase/config";
import { useState } from "react";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Sucesso!
    } catch (err: any) {
      // Converte erro do Firebase em mensagem legível
      const userMessage = getAuthErrorMessage(err);
      setError(userMessage);
      // error = "Email inválido" ou "Senha incorreta", etc
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p className="text-red-600">{error}</p>}
      <button type="submit">Entrar</button>
    </form>
  );
}
```

---

## cn(...classes): string

Merge de classes Tailwind CSS com suporte a valores falsy.

### Descrição
Função auxiliar para combinar múltiplas classes Tailwind, ignorando valores `undefined`, `null` e `false`.

### Parâmetros

```typescript
cn(
  baseClass: string,
  conditionalClass: string | undefined | false,
  ...otherClasses: (string | undefined | null | false)[]
): string
```

### Retorno

`string` - Classes combinadas

### Exemplo de Uso

```tsx
import { cn } from "../utils";

export function Card({ isHighlighted, isPrimary, className }) {
  return (
    <div
      className={cn(
        "rounded-lg p-4 bg-white",                    // Sempre
        isHighlighted && "border-2 border-blue-600",  // Condicional
        isPrimary && "shadow-lg",                      // Condicional
        className,                                     // Custom classes
      )}
    >
      Conteúdo
    </div>
  );
}

// Uso
<Card isHighlighted={true} isPrimary={false} />
// Resultado: "rounded-lg p-4 bg-white border-2 border-blue-600"
```

---

## isValidEmail(email: string): boolean

Valida se um email tem formato válido.

### Descrição
Usa regex básica para verificar se o email tem o padrão `algo@dominio.extensão`.

### Parâmetros

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `email` | `string` | Email a validar |

### Retorno

`boolean` - `true` se válido, `false` caso contrário

### Exemplo de Uso

```tsx
import { isValidEmail } from "../utils";
import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!isValidEmail(email)) {
      setError("Email inválido");
      return;
    }
    // Continuar com inscrição
  };

  return (
    <>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      {error && <p>{error}</p>}
      <button onClick={handleSubmit}>Inscrever</button>
    </>
  );
}
```

---

## isValidPassword(password: string): boolean

Valida se uma senha atende aos requisitos mínimos.

### Descrição
Verifica se a senha tem pelo menos 6 caracteres (requisito do Firebase).

### Parâmetros

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `password` | `string` | Senha a validar |

### Retorno

`boolean` - `true` se válido, `false` caso contrário

### Exemplo de Uso

```tsx
import { isValidPassword } from "../utils";

export function RegisterForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);

    if (newPassword && !isValidPassword(newPassword)) {
      setError("Mínimo 6 caracteres");
    } else {
      setError("");
    }
  };

  return (
    <>
      <input
        type="password"
        value={password}
        onChange={handleChange}
        placeholder="Mínimo 6 caracteres"
      />
      {error && <p className="text-red-600">{error}</p>}
    </>
  );
}
```

---

## formatDate(date: any): string

Formata uma data do Firestore para o padrão brasileiro.

### Descrição
Converte timestamps do Firestore (formato `{ seconds, nanoseconds }`) para string legível em português.

### Parâmetros

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `date` | `any` | Timestamp do Firestore ou null |

### Retorno

`string` - Data formatada como "DD/MM/YYYY" ou string vazia se inválida

### Exemplo de Uso

```tsx
import { formatDate } from "../utils";
import type { Project } from "../types";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <tr>
      <td>{project.name}</td>
      <td>{formatDate(project.createdAt)}</td>
    </tr>
  );
}

// Se project.createdAt = Firestore timestamp
// Resultado: "14/04/2026"
```

---

## getInitials(email: string): string

Extrai as iniciais de um email para exibir em avatares.

### Descrição
Pega o primeiro caractere do email e converte para maiúscula.

### Parâmetros

| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `email` | `string` | Email do usuário ou vazio |

### Retorno

`string` - Letra maiúscula inicial ou "?"

### Exemplo de Uso

```tsx
import { getInitials } from "../utils";
import { useAuth } from "../contexts/AuthContext";

export function Avatar() {
  const { user } = useAuth();
  const initials = getInitials(user?.email || "");

  return (
    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
      {initials}
    </div>
  );
}

// Se user.email = "joao@example.com"
// Resultado: "J" em um avatar redondo azul
```

---

## Como Adicionar uma Nova Utility

1. **Abrir** `src/utils/index.ts`
2. **Escrever a função** com tipos bem definidos:

```typescript
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}
```

3. **Usar em qualquer lugar**:

```tsx
import { truncateText } from "../utils";

export function ProjectCard({ project }) {
  return (
    <div>
      <h3>{truncateText(project.name, 20)}</h3>
      <p>{truncateText(project.description, 50)}</p>
    </div>
  );
}
```

---

## Best Practices para Utilities

### ✅ Bom - Função pura, sem side effects

```typescript
export function calculateDiscount(price: number, discountPercent: number): number {
  return price * (1 - discountPercent / 100);
}
```

### ❌ Ruim - Função com side effects

```typescript
export function processPayment(amount: number) {
  const result = amount * 0.9;
  console.log("Processando..."); // Side effect
  return result;
}
```

### ✅ Bom - Types bem definidos

```typescript
export function filterActiveProjects(projects: Project[]): Project[] {
  return projects.filter((p) => p.status === "active");
}
```

### ❌ Ruim - Types genéricos demais

```typescript
export function filterActive(items: any[]): any[] {
  return items.filter((i) => i.status === "active");
}
```
