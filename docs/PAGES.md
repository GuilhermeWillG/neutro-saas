# 📄 Documentação de Páginas

Descrição detalhada de cada página/rota do sistema.

---

## Tabela de Rotas

| Rota | Tipo | Componente | Descrição |
|------|------|-----------|-----------|
| `/login` | Pública | `Login.tsx` | Autenticação do usuário |
| `/register` | Pública | `Register.tsx` | Registro de nova conta |
| `/forgot-password` | Pública | `ForgotPassword.tsx` | Recuperação de senha |
| `/dashboard` | Protegida | `Dashboard.tsx` | Visão geral dos projetos |
| `/projects` | Protegida | `Projects.tsx` | Gerenciador de projetos (CRUD) |
| `/billing` | Protegida | `Billing.tsx` | Planos e assinatura |
| `/settings` | Protegida | `Settings.tsx` | Configurações da conta |

---

## Páginas Públicas (Autenticação)

### 🔐 Login (`src/pages/auth/Login.tsx`)

**Propósito**: Autenticar usuário existente

**Funcionalidades**:
- Input de email (com ícone de email)
- Input de senha (com ícone de cadeado)
- Botão "Entrar"
- Link para "Esqueci minha senha"
- Link para "Criar conta"
- Exibição de mensagens de erro

**Fluxo**:
1. Usuário preenche email e senha
2. Clica em "Entrar"
3. Função `signInWithEmailAndPassword()` é chamada
4. Se sucesso → Redireciona para `/dashboard`
5. Se erro → Exibe mensagem de erro traduzida

**Componentes usados**:
- `<FormInput />` - Inputs de email e senha
- `<Button />` - Botão "Entrar"
- `<Card />` - Container principal

**Serviços/Contextos usados**:
- Firebase Auth (`signInWithEmailAndPassword`)
- `getAuthErrorMessage()` - Tradução de erro
- `useAuth()` - Para redirecionar se já logado

---

### 👤 Register (`src/pages/auth/Register.tsx`)

**Propósito**: Registrar novo usuário

**Funcionalidades**:
- Input de email
- Input de senha
- Input de confirmação de senha
- Validação de senhas iguais
- Mensagens de erro específicas

**Fluxo**:
1. Usuário preenche email e senhas
2. Valida se senhas são iguais
3. Clica em "Criar conta gratuita"
4. Função `createUserWithEmailAndPassword()` é chamada
5. Se sucesso → Redireciona para `/dashboard`
6. Se erro → Exibe erro traduzido (ex: "Email já está em uso")

**Componentes usados**:
- `<FormInput />`
- `<Button />`
- `<Card />`

**Validações**:
- Senhas devem ser iguais
- Senha mínimo 6 caracteres (requerimento Firebase)

---

### 🔑 Forgot Password (`src/pages/auth/ForgotPassword.tsx`)

**Propósito**: Permitir recuperação de senha

**Funcionalidades**:
- Input de email
- Envio de email de recuperação
- Mensagem de sucesso com instruções
- Link para voltar ao login

**Fluxo**:
1. Usuário preenche email
2. Clica em "Enviar link de recuperação"
3. Firebase envia email com link único
4. Exibe mensagem de sucesso
5. Usuário segue instruções no email

**Serviços usados**:
- Firebase Auth (`sendPasswordResetEmail`)

---

## Páginas Protegidas (Requerem Autenticação)

### 📊 Dashboard (`src/pages/Dashboard.tsx`)

**Propósito**: Visão geral dos projetos do usuário

**Funcionalidades**:
- Exibir total de projetos
- Exibir total de projetos ativos
- Exibir plano atual
- Listar 5 últimos projetos

**Componentes usados**:
- `<Card />` - Cards de estatísticas
- `<StatusBadge />` - Status dos projetos

**Serviços usados**:
- `getUserProjects()` - Buscar projetos em tempo real

**Estrutura**:
```
Dashboard Container
├── 3 Cards de Estatísticas
│   ├── Total de Projetos
│   ├── Ativos este mês
│   └── Plano Atual
└── Card com Lista de Últimos 5 Projetos
    ├── Nome
    ├── Descrição
    └── Status (com cor automática)
```

---

### 📁 Projects (`src/pages/Projects.tsx`)

**Propósito**: Gerenciar todos os projetos (CRUD)

**Funcionalidades**:
- Listar todos os projetos em tabela
- Exibir: Nome, Descrição, Status
- Botão de deletar cada projeto
- Confirmação antes de deletar
- Mensagem quando não há projetos

**Componentes usados**:
- `<StatusBadge />` - Status com cores

**Serviços usados**:
- `getUserProjects()` - Listar projetos
- `deleteProject()` - Deletar projeto

**Estrutura**:
```
Projects Container
└── Tabela
    ├── Cabeçalho (Nome | Descrição | Status | Ações)
    └── Linhas (um por projeto)
        ├── Nome
        ├── Descrição
        ├── StatusBadge
        └── Botão Deletar (ícone lixeira)
```

**Próximas Features**: Adicionar botões de Editar, botão de Criar novo projeto.

---

### 💳 Billing (`src/pages/Billing.tsx`)

**Propósito**: Exibir planos e gerenciar assinatura

**Funcionalidades**:
- Exibir 3 planos (Starter, Pro, Enterprise)
- Destacar plano atual
- Listar features de cada plano
- Botão "Assinar" ou "Plano atual" conforme aplicável

**Constantes usadas**:
- `BILLING_PLANS` - Array com todos os planos

**Componentes usados**:
- `<Button />` - Botão assinar/plano atual

**Estrutura**:
```
Billing Container
└── Grid 3 Colunas (1 por plano)
    ├── Nome do Plano
    ├── Preço (ex: R$29/mês)
    ├── Lista de Features
    └── Botão (Assinar ou Plano Atual)
```

**Próximas Features**: Integração com gateway de pagamento, webhook de webhook de confirmação.

---

### ⚙️ Settings (`src/pages/Settings.tsx`)

**Propósito**: Configurações da conta do usuário

**Funcionalidades**:
- Editar nome (displayName)
- Editar email
- Botão Salvar alterações
- Botão Sair da conta

**Componentes usados**:
- `<FormInput />` - Nome e Email
- `<Button />` - Salvar e Sair
- `<Card />` - Container

**Serviços usados**:
- Firebase Auth (`updateProfile`, `updateEmail`, `signOut`)

**Fluxo**:
1. Carrega nome e email atuais do usuário
2. Usuário edita campos
3. Clica "Salvar alterações"
4. Valida e atualiza no Firebase
5. Exibe mensagem de sucesso/erro

**Estrutura**:
```
Settings Container
└── Card
    ├── FormInput Nome
    ├── FormInput Email
    ├── Button Salvar
    └── Link Sair
```

---

## Componentes de Layout

### Layout Principal (`src/components/Layout.tsx`)

**Estrutura**:
```
<div className="flex min-h-screen">
  <Sidebar />
  <main className="flex-1 ml-64">
    <Outlet />  {/* Página renderizada aqui */}
  </main>
</div>
```

**Função**: Envolver rotas protegidas com Sidebar + conteúdo

---

### Sidebar (`src/components/Sidebar.tsx`)

**Componentes**:
```
<Sidebar>
  ├── Logo "NeutroSaaS"
  ├── Menu de Navegação (vem de SIDEBAR_MENU_ITEMS)
  │   ├── Dashboard
  │   ├── Projetos
  │   ├── Assinatura
  │   └── Configurações
  ├── Perfil do Usuário
  │   ├── Avatar com iniciais
  │   ├── Email
  │   └── Botão Sair
  └── ...
```

---

## Fluxo de Autenticação

```
Usuário não autenticado
    ↓
Clica em link públicopath (login, register, etc)
    ↓
Page renderiza com sucesso
    ↓
[Depois de autenticado]
    ↓
Clica em link protegido (/dashboard, /projects)
    ↓
ProtectedRoute verifica useAuth()
    ↓
Se não autenticado: redireciona para /login
Se autenticado: renderiza Layout + Page
```

---

## Como Adicionar uma Nova Página

### Exemplo: Adicionar Página de Relatórios

**1. Criar arquivo**:
```typescript
// src/pages/Reports.tsx
import { useEffect, useState } from "react";
import { getUserProjects } from "../services/projectService";
import type { Project } from "../types";
import { Card } from "../components/Card";

export default function Reports() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const unsub = getUserProjects(setProjects);
    return unsub;
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1>Relatórios</h1>
      {/* Conteúdo */}
    </div>
  );
}
```

**2. Adicionar rota em `src/App.tsx`**:
```typescript
import Reports from "./pages/Reports";

<Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
  {/* ... rotas existentes */}
  <Route path="/reports" element={<Reports />} />
</Route>
```

**3. Adicionar ao menu em `src/constants/index.ts`**:
```typescript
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

## Estados da UI por Página

### Dashboard

| Estado | Exibição |
|--------|----------|
| Loading | Spinner ou skeleton screens |
| Sem projetos | Mensagem "Crie seu primeiro projeto" |
| Com projetos | Cards de estatísticas + lista de últimos 5 |

### Projects

| Estado | Exibição |
|--------|----------|
| Loading | Spinner |
| Sem projetos | "Nenhum projeto encontrado" |
| Com projetos | Tabela com todos |

### Billing

| Estado | Exibição |
|--------|----------|
| Sempre | 3 cards com planos (não tem loading) |

### Settings

| Estado | Exibição |
|--------|----------|
| Carregando dados do usuário | Skeleton ou disable inputs |
| Editando | Inputs habilitados |
| Salvando | Botão desabilitado com "Salvando..." |
| Sucesso | Alerta "Configurações salvas com sucesso!" |
| Erro | Alerta "Erro ao salvar configurações" |

---

## Padrões de Código por Página

### Estrutura Padrão

```tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getUserProjects } from "../services/projectService";
import type { Project } from "../types";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { COMMON_STYLES } from "../constants";

export default function MeuPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = getUserProjects((projects) => {
      setData(projects);
      setLoading(false);
    });
    return unsub;
  }, []);

  const handleAction = async () => {
    try {
      // Lógica aqui
    } catch (error) {
      console.error("Erro:", error);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className={COMMON_STYLES.heading1}>Título</h1>
      
      {loading && <p>Carregando...</p>}
      {!loading && data.length === 0 && <p>Nenhum dado found</p>}
      {!loading && data.length > 0 && (
        <Card>
          {/* Conteúdo */}
        </Card>
      )}
    </div>
  );
}
```

---

## Próximas Features Sugeridas

- [ ] Editar Projeto (modal ou página)
- [ ] Criar Projeto (modal ou página)
- [ ] Comentários em Projetos
- [ ] Compartilhar Projeto
- [ ] Equipe/Colaboradores
- [ ] Notificações
- [ ] Upload de Arquivos
- [ ] Webhooks
- [ ] Integração com APIs externas

---

**Última atualização**: 14 de Abril, 2026
