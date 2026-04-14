# 📚 Índice de Documentação

Bem-vindo! Use este índice para encontrar rapidamente o que você precisa.

---

## 🚀 Comece Aqui

| Arquivo | O Que É | Para Quem |
|---------|---------|-----------|
| [README_DEV.md](../README_DEV.md) | 📖 **Guia do Desenvolvedor** - Começo rápido, instalação, estrutura geral | Todo dev novo |
| [DOCUMENTATION.md](../DOCUMENTATION.md) | 🏗️ **Visão Geral da Arquitetura** - Camadas, estrutura de pastas, fluxo de dados | Arquitetos, leads |

---

## 📚 Referências Detalhadas

### Código Pronto para Usar ⚡
| Arquivo | Conteúdo |
|---------|----------|
| [CHEATSHEET.md](CHEATSHEET.md) | **⚡ Snippets prontos para copiar e colar** - Auth, componentes, serviços, modais |

### UI & Componentes 🎨
| Arquivo | Conteúdo |
|---------|----------|
| [COMPONENTS.md](COMPONENTS.md) | **Button, Card, FormInput, StatusBadge** - Props, exemplos, como criar novos |
| [CONSTANTS.md](CONSTANTS.md) | **Valores reutilizáveis** - Status, planos, menu itens, estilos, mensagens |

### Back-end & Padrões 🔧
| Arquivo | Conteúdo |
|---------|----------|
| [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md) | **CRUD operations, AuthContext, useAuth hook** - Padrões e exemplos |
| [TYPES.md](TYPES.md) | **TypeScript interfaces** - Project, AuthContextType, ApiResponse<T> |
| [UTILS.md](UTILS.md) | **6 funções utilitárias** - Validação, formatação, auth errors |

### Funcionalidades 📄
| Arquivo | Conteúdo |
|---------|----------|
| [PAGES.md](PAGES.md) | **Todas as 7 rotas documentadas** - Funcionalidades, componentes usados, fluxo |

### Implementação 🛠️
| Arquivo | Conteúdo |
|---------|----------|
| [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) | **4 exemplos completos** - Tags, Reports, Service, Validations + checklist |
| [CLEANUP_REPORT.md](../CLEANUP_REPORT.md) | **Relatório de refatoração** - O que foi removido, criado, melhorado |

---

## 🎯 Procurando Por...

### "Como fazer X?"

- Criar um **novo componente**? → [COMPONENTS.md](COMPONENTS.md#como-criar-um-novo-componente)
- Adicionar uma **nova constante**? → [CONSTANTS.md](CONSTANTS.md#como-adicionar-novas-constantes)
- Criar uma **nova utilidade**? → [UTILS.md](UTILS.md#criando-novas-utilidades)
- Implementar uma **nova página**? → [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md#exemplo-4-adicionar-página-reports)
- Adicionar **nova feature CRUD**? → [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md#criando-novo-serviço)
- Criar um **novo serviço Firebase**? → [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md#padrão-para-novo-serviço)

### "Como usar X?"

- **Autenticação** (fazer login, pegar usuário)? → [CHEATSHEET.md](CHEATSHEET.md#-autenticação)
- **Button, Card, FormInput**? → [CHEATSHEET.md](CHEATSHEET.md#-componentes) ou [COMPONENTS.md](COMPONENTS.md)
- **Status, Planos de preço, Menu**? → [CHEATSHEET.md](CHEATSHEET.md#-constantes) ou [CONSTANTS.md](CONSTANTS.md)
- **Validar email/senha, formatar data**? → [CHEATSHEET.md](CHEATSHEET.md#-utilities) ou [UTILS.md](UTILS.md)
- **CRUD de projetos** (add, listar, atualizar, deletar)? → [CHEATSHEET.md](CHEATSHEET.md#-serviços)
- **Estrutura de uma página**? → [CHEATSHEET.md](CHEATSHEET.md#-estrutura-de-página-padrão)
- **Formulário típico**? → [CHEATSHEET.md](CHEATSHEET.md#-formulário-típico)
- **Lista com ações**? → [CHEATSHEET.md](CHEATSHEET.md#-componente-com-lista)

### "Que rotas existem?"

Todas as 7 rotas estão documentadas em [PAGES.md](PAGES.md)

### "Qual é o padrão de?"

- **Padrão de componente**? → [COMPONENTS.md](COMPONENTS.md)
- **Padrão de serviço**? → [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md#padrão-de-serviço)
- **Padrão de contexto**? → [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md#padrão-de-contexto)
- **Padrão de página**? → [CHEATSHEET.md](CHEATSHEET.md#-estrutura-de-página-padrão)
- **Padrão de formulário**? → [CHEATSHEET.md](CHEATSHEET.md#-formulário-típico)

---

## 📖 Por Função

### 🎓 Novo na equipe?
1. Leia [README_DEV.md](../README_DEV.md) - Setup e overview (10 min)
2. Explore [DOCUMENTATION.md](../DOCUMENTATION.md) - Arquitetura geral (5 min)
3. Guarde [CHEATSHEET.md](CHEATSHEET.md) no favorito - Referência rápida (consulte conforme precisa)

### 🎨 UI Developer?
- [COMPONENTS.md](COMPONENTS.md) - Componentes disponíveis e como criar
- [CONSTANTS.md](CONSTANTS.md) - Valores reutilizáveis (cores, tamanhos, etc)
- [CHEATSHEET.md](CHEATSHEET.md#-componentes) - Snippets de componentes

### 🔧 Backend/Full-stack Developer?
- [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md) - Padrões Firebase, CRUD
- [TYPES.md](TYPES.md) - Interfaces TypeScript
- [UTILS.md](UTILS.md) - Funções de validação e helpers
- [CHEATSHEET.md](CHEATSHEET.md#-serviços) - CRUD snippets

### 🚀 Adicionando Nova Feature?
- [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) - 4 exemplos passo-a-passo
- [CHEATSHEET.md](CHEATSHEET.md) - Snippets prontos
- Combine com [COMPONENTS.md](COMPONENTS.md), [CONSTANTS.md](CONSTANTS.md), [UTILS.md](UTILS.md)

### 🏗️ Arquitecto/Lead?
- [DOCUMENTATION.md](../DOCUMENTATION.md) - Visão geral
- [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) - Padrões de implementação
- [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md) - Padrões de serviços e contextos
- [CLEANUP_REPORT.md](../CLEANUP_REPORT.md) - Histórico de refatoração

---

## 🧭 Mapa de Arquivo de Documentação

```
d:/neutro-saas/
├── DOCUMENTATION.md                  🏗️ Arquitetura
├── README_DEV.md                     📖 Guia do Dev
├── CLEANUP_REPORT.md                 📊 Relatório
└── docs/
    ├── INDEX.md                      📚 Você está aqui
    ├── CHEATSHEET.md                 ⚡ Snippets
    ├── COMPONENTS.md                 🎨 UI
    ├── CONSTANTS.md                  🔵 Valores
    ├── TYPES.md                      🔷 TypeScript
    ├── UTILS.md                      🔧 Helpers
    ├── SERVICES_CONTEXTS.md          💾 Backend
    ├── PAGES.md                      📄 Rotas
    └── IMPLEMENTATION_GUIDE.md       🛠️ Como fazer
```

---

## 🔍 Busca Rápida por Tópico

### Autenticação
- Login, Register, Forgot Password → [PAGES.md](PAGES.md)
- `useAuth()` hook → [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md)
- Erros de auth → [UTILS.md](UTILS.md#getautherrormes Sage)
- Snippets → [CHEATSHEET.md](CHEATSHEET.md#-autenticação)

### Banco de Dados / Firebase
- CRUD de projetos → [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md)
- Estrutura Project → [TYPES.md](TYPES.md)
- Exemplos de código → [CHEATSHEET.md](CHEATSHEET.md#-serviços)

### UI / Componentes
- Button, Card, Input → [COMPONENTS.md](COMPONENTS.md)
- Usar componentes → [CHEATSHEET.md](CHEATSHEET.md#-componentes)
- Criar novo componente → [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)

### Formulários
- FormInput → [COMPONENTS.md](COMPONENTS.md#forminput)
- Validação → [UTILS.md](UTILS.md#isavalidemail)
- Exemplo completo → [CHEATSHEET.md](CHEATSHEET.md#-formulário-típico)

### Constantes
- Todos os valores → [CONSTANTS.md](CONSTANTS.md)
- Como usar → [CHEATSHEET.md](CHEATSHEET.md#-constantes)

### Utilidades
- Funções helper → [UTILS.md](UTILS.md)
- Exemplos → [CHEATSHEET.md](CHEATSHEET.md#-utilities)

### Páginas / Rotas
- Todas as rotas → [PAGES.md](PAGES.md)
- Dashboard, Projects, Billing, Settings → [PAGES.md](PAGES.md)

---

## 📱 Tamanho dos Arquivos

| Arquivo | Linhas | Tempo de Leitura |
|---------|--------|-----------------|
| README_DEV.md | 600+ | 15 min |
| DOCUMENTATION.md | 300+ | 10 min |
| CHEATSHEET.md | 450+ | 5 min (skim) |
| COMPONENTS.md | 400+ | 10 min |
| CONSTANTS.md | 300+ | 8 min |
| TYPES.md | 250+ | 7 min |
| UTILS.md | 400+ | 10 min |
| SERVICES_CONTEXTS.md | 450+ | 12 min |
| PAGES.md | 500+ | 15 min |
| IMPLEMENTATION_GUIDE.md | 600+ | 20 min |
| CLEANUP_REPORT.md | 200+ | 5 min |

---

## 💾 Estrutura de Projeto

```
src/
├── components/           🎨 Componentes reutilizáveis
│   ├── Button.tsx       - Botão multi-variante
│   ├── Card.tsx         - Container padrão
│   ├── FormInput.tsx    - Input com ícone
│   ├── StatusBadge.tsx  - Badge de status
│   ├── Layout.tsx       - Layout principal
│   └── Sidebar.tsx      - Menu lateral
│
├── pages/               📄 Páginas/rotas
│   ├── Dashboard.tsx    - Página inicial
│   ├── Projects.tsx     - Lista de projetos
│   ├── Billing.tsx      - Planos e pagamento
│   ├── Settings.tsx     - Configurações
│   └── auth/
│       ├── Login.tsx    - Banco de dados, autenticação, e roteamento
│       ├── Register.tsx
│       └── ForgotPassword.tsx
│
├── services/            💾 Backend
│   └── projectService.ts - CRUD de projetos (add, get, update, delete)
│
├── contexts/            🔐 Estado global
│   └── AuthContext.tsx  - Autenticação (user, loading)
│
├── firebase/            🔥 Configuração
│   └── config.ts        - Firebase auth + firestore
│
├── constants/           🔵 Valores
│   └── index.ts         - 8 grupos de constantes
│
├── types/               🔷 TypeScript
│   └── index.ts         - Interfaces e tipos
│
├── utils/               🔧 Helpers
│   └── index.ts         - 6 funções utilitárias
│
└── App.tsx              ⚙️ Routing principal
```

---

## ✅ Checklist para Novas Features

Quando adicionando nova feature, siga a ordem:

- [ ] 1. Ler a feature em [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)
- [ ] 2. Adicionar types em `src/types/index.ts`
- [ ] 3. Adicionar constants em `src/constants/index.ts` (se necessário)
- [ ] 4. Criar/usar componentes em `src/components/`
- [ ] 5. Implementar serviço em `src/services/` (se CRUD)
- [ ] 6. Criar página em `src/pages/`
- [ ] 7. Adicionar rota em `App.tsx`
- [ ] 8. Testar com `npm run dev`
- [ ] 9. Verificar lint com `npm run lint`
- [ ] 10. Atualizar esta documentação

---

## 🆘 Troubleshooting

**Componente não renderiza?** → [CHEATSHEET.md](CHEATSHEET.md#-debug--troubleshooting)

**Build error?** → Verifique `npm run build` na seção commands de [CHEATSHEET.md](CHEATSHEET.md#-comandos-úteis)

**Firebase error?** → [SERVICES_CONTEXTS.md](SERVICES_CONTEXTS.md) tem exemplos de tratamento

**Type error?** → Verifique [TYPES.md](TYPES.md) para interfaces disponíveis

---

## 📞 Precisa de Ajuda?

1. **Comece com [CHEATSHEET.md](CHEATSHEET.md)** - Snippets prontos
2. **Depois procure no [INDEX.md](INDEX.md)** (você está aqui!)
3. **Consulte o arquivo específico** - Links estão neste índice
4. **Se ainda não achar**, verifique [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)

---

**Versão**: 1.0  
**Atualizado**: 14 de Abril, 2026  
**Mantém**: Sistema NeutroSaaS completo

---

**Dica**: Pressione `Ctrl+F` para buscar por palavra-chave neste arquivo!
