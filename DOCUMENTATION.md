# 📚 Documentação NeutroSaaS

Documentação técnica completa do sistema SaaS desenvolvido em React + TypeScript + Firebase + Tailwind CSS.

## 📑 Índice

1. [Arquitetura do Projeto](#arquitetura-do-projeto)
2. [Estrutura de Pastas](#estrutura-de-pastas)
3. [Componentes Reutilizáveis](#componentes-reutilizáveis)
4. [Constantes Centralizadas](#constantes-centralizadas)
5. [Types & Interfaces](#types--interfaces)
6. [Utilities](#utilities)
7. [Serviços](#serviços)
8. [Contextos](#contextos)
9. [Páginas](#páginas)
10. [Como Adicionar Novas Features](#como-adicionar-novas-features)

---

## Arquitetura do Projeto

### Visão Geral

O NeutroSaaS segue uma arquitetura em **layers** (camadas), separando responsabilidades:

```
┌─────────────────────────────────────┐
│         UI Components               │ ← Card, Button, FormInput, StatusBadge
├─────────────────────────────────────┤
│         Pages (Features)            │ ← Dashboard, Projects, Billing, etc
├─────────────────────────────────────┤
│         Services (Logic)            │ ← projectService, authService
├─────────────────────────────────────┤
│         Contexts (State)            │ ← AuthContext
├─────────────────────────────────────┤
│    Firebase (Backend)               │ ← Auth, Firestore
└─────────────────────────────────────┘
```

### Fluxo de Dados

```
User Interaction
     ↓
Page Component
     ↓
Service (CRUD operations)
     ↓
Firebase (Firestore/Auth)
     ↓
Context Updates (AuthContext)
     ↓
UI Re-renders with new data
```

---

## Estrutura de Pastas

```
src/
├── components/              # Componentes reutilizáveis
│   ├── Button.tsx          # Botão com variantes
│   ├── Card.tsx            # Container estilizado
│   ├── FormInput.tsx       # Input com ícones
│   ├── StatusBadge.tsx     # Badge de status
│   ├── Layout.tsx          # Layout principal
│   └── Sidebar.tsx         # Menu lateral
│
├── constants/              # Valores constantes do app
│   └── index.ts            # Status, estilos, planos, mensagens
│
├── contexts/               # Context API para state global
│   └── AuthContext.tsx     # Autenticação do usuário
│
├── firebase/               # Configuração do Firebase
│   └── config.ts           # Array credentials e inicialização
│
├── pages/                  # Componentes de páginas
│   ├── Dashboard.tsx       # Visão geral de projetos
│   ├── Projects.tsx        # Gerenciador de projetos
│   ├── Billing.tsx         # Planos de preço
│   ├── Settings.tsx        # Configurações da conta
│   └── auth/               # Páginas de autenticação
│       ├── Login.tsx
│       ├── Register.tsx
│       └── ForgotPassword.tsx
│
├── services/               # Lógica de negócio (CRUD, API calls)
│   └── projectService.ts   # Operações com projetos
│
├── types/                  # TypeScript interfaces e types
│   └── index.ts            # Project, AuthContextType, ApiResponse
│
├── utils/                  # Funções auxiliares
│   └── index.ts            # Validação, formatação, tratamento de erro
│
└── App.tsx                 # Componente raiz com rotas
```

---

