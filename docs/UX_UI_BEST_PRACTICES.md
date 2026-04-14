# 🎨 UX/UI Best Practices - NeutroSaaS)

Guia prático de UX/UI baseado em Nielsen + Design Patterns modernos.

---

## 🎯 Princípios Fundamentais

### 1️⃣ Visual Hierarchy (Hierarquia Visual)
Use tamanho, peso e cor para guiar o olho

```tsx
// ✅ BOM - Hierarquia clara
<div>
  <h1 className="text-4xl font-black">Título</h1>
  <p className="text-base text-slate-600">Subtítulo explicativo</p>
  <p className="text-sm text-slate-500">Texto muito pequeno</p>
</div>

// ❌ RUIM - Sem hierarquia
<div>
  <p>Título</p>
  <p>Subtítulo</p>
  <p>Texto pequeno</p>
</div>
```

### 2️⃣ Feedback Visual (Todos os Estados)
Mostrar claramente o que está acontecendo

```tsx
// ✅ BOM - 5 estados
<Button
  isLoading={loading}           // Estado loading
  disabled={!isValid}           // Estado disabled
  className="focus-visible:ring-2" // Estado focus
  // hover:bg-blue-700         // Estado hover
>
  Enviar
</Button>

// ❌ RUIM - Sem estados
<Button>Enviar</Button>
```

### 3️⃣ Consistência (Mesmas Padrões Sempre)
Um elemento = sempre mesmo visual e comportamento

```tsx
// ✅ BOM - Consistente
<Button variant="primary">Salvar</Button>
<Button variant="primary">Confirmar</Button>
<Button variant="primary">Enviar</Button>

// ❌ RUIM - Inconsistente
<button className="bg-blue-600">Salvar</button>
<button className="bg-blue-500">Confirmar</button>
<button className="bg-blue-700">Enviar</button>
```

### 4️⃣ Accessibility (100% Dos Usuários)
Sem dependência de visão, cor ou motor fino

```tsx
// ✅ BOM - Acessível
<label htmlFor="email">Email*</label>
<input
  id="email"
  type="email"
  required
  aria-label="Email para login"
  className="focus-visible:ring-2"  // Focus visível
/>

// ❌ RUIM - Não acessível
<input
  type="email"
  style={{ border: 'red 2px' }}  // Cor só
  placeholder="Email"  // Sem label
/>
```

### 5️⃣ Gestalt Principles (Agrupamento Visual)
Elementos próximos parecem relacionados

```tsx
// ✅ BOM - Agrupado com Card
<Card>
  <h3>Seção</h3>
  <FormInput ... />
  <FormInput ... />
  <Button>Enviar</Button>
</Card>

// ❌ RUIM - Espalhado
<h3>Seção</h3>
<FormInput ... />
<p>Espaço vazio</p>
<p>Mais espaço</p>
<FormInput ... />
<Button>Enviar</Button>
```

---

## 💬 Feedback Visual em Detalhes

### Estados que DEVEM ter feedback

```
1. Hover     → Mudança subtle (shadow, cor, fundo)
2. Active    → Clique visual (scale, press)
3. Focus     → Ring colorido (acessibilidade)
4. Disabled  → Opacity reduzida (sem interação)
5. Loading   → Spinner + label "Carregando..."
6. Error     → Cor vermelha + mensagem + ícone
7. Success   → Cor verde + ícone (opcional animação)
```

### Exemplo Completo

```tsx
// Button com todos os estados
<Button
  variant="primary"
  size="md"
  isLoading={isSubmitting}        // Loading spinner
  disabled={!formValid}           // Disabled visual
  className="hover:shadow-lg"     // Hover shadow
  // + active:scale-95 do Button.tsx
  // + focus-visible:ring-2 do Button.tsx
>
  {isSubmitting ? "Salvando..." : "Salvar"}
</Button>
```

---

## 📝 Formulários

### Do's ✅

```tsx
// ✅ Label clara + helper text
<FormInput
  label="Email de acesso"
  placeholder="seu@email.com"
  value={email}
  onChange={...}
  helpText="Usaremos para enviar notificações"
  error={error}  // Se houver erro
/>

// ✅ Required field marcado
<FormInput
  label="Nome do projeto"  // Já marca * internamente
  required
/>

// ✅ Error message específica
{error && (
  <p className="text-red-600 text-sm">
    ✕ Email já cadastrado. Tente outro.
  </p>
)}
```

### Don'ts ❌

```tsx
// ❌ Placeholder como label
<input placeholder="Email" />

// ❌ Sem helper text
<input type="password" />

// ❌ Erro genérico
{error && <p>Erro</p>}

// ❌ Só cor for indicar required
<input style={{ borderColor: 'red' }} />
```

---

## 🎨 Cores - Uso Semântico

### Cores hanno Significado

```
🔵 Blue     → Primary (botões principais, links)
⚪ Gray     → Neutral (backgrounds, borders)
🟢 Green    → Success (aprovado, ativo, ok)
🟡 Amber    → Warning (pausado, atenção)
🔴 Red      → Error (deletar, falha, proibido)
```

### Testes

```bash
# Converter para escala de cinza (testador de contraste)
grayscale(100)

# Se a interface fizer sentido em cinza, cores são semânticas
```

---

## 🎭 Tipografia

### Uso Correto

```tsx
// ✅ BOM
<h1 className="text-4xl font-black">Título principal</h1>
<h2 className="text-2xl font-bold">Seção</h2>
<p className="text-base">Padrão</p>
<p className="text-sm text-slate-500">Secundário</p>

// ❌ RUIM
<h1 className="text-base">Título</h1>
<span className="text-3xl">Não é título</span>
<p className="text-xs" style={{ fontSize: '5px' }}>Ilegível</p>
```

### Tamanhos de Fonte

```
Mínimo legível: 14px (normal) ou 16px (mobile)
Ocular confortável: 16px
Títulos: 20px+
muito pequeno (< 12px): só para refs/data/labels
```

---

## 📱 Responsividade

### Mobile-First Approach

```tsx
// ✅ BOM - Mobile first
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
  {/* 1 coluna mobile, 2 tablet, 4 desktop */}
</div>

// ❌ RUIM - Desktop first (não funciona mobile)
<div className="grid grid-cols-4 md:grid-cols-2 sm:grid-cols-1">
  {/* Confuso e contra-intuitivo */}
</div>
```

### Padding Responsivo

```tsx
// ✅ BOM
<main className="p-4 md:p-8 lg:p-12">
  {/* 16px mobile, 32px tablet, 48px desktop */}
</main>

// ❌ RUIM
<main style={{ padding: '32px' }}>
  {/* Muito apertado em mobile */}
</main>
```

---

## 🖱️ Interactividade (NÃO Animações)

### Diferença

```
Microinteracção: Feedback rápido (200ms)
Animação: Sequência intencional (500ms+)

❌ RUIM: Animação toda vez que está hover
✅ BOM: Transição suave + escala ativa
```

### Boas Práticas

```tsx
// ✅ BOM - Feedback rápido
<button className="transition-all duration-200 hover:shadow-lg">
  Click me
</button>

// ❌ RUIM - Muito rápido ou muito lento
<button className="duration-50">Muito rápido</button>
<button className="duration-1000">Muito lento</button>
```

---

## ♿ Acessibilidade Simples

### Checklist

```
☐ Todos inputs têm <label>
☐ Botões são <button> (não <div>)
☐ Links são <a> (não <button>)
☐ Contraste ≥ 4.5:1
☐ Focus visível com ring
☐ Sem dependência de cor só
☐ Ícones têm alt text ou aria-label
☐ Imagens têm alt text
☐ Formulário é navegável com Tab
☐ Mensagens de erro claras
```

### Exemplo

```tsx
// ✅ ACESSÍVEL
<div className="flex items-center gap-3">
  <Trash2 size={20} aria-label="Deletar" />
  <button
    onClick={handleDelete}
    className="focus-visible:ring-2"
    aria-label="Deletar projeto"
  >
    Deletar
  </button>
</div>

// ❌ NÃO ACESSÍVEL
<div onClick={handleDelete}>
  <Trash2 size={20} />
</div>
```

---

## 🎯 Design Patterns Comuns

### Loading State

```tsx
{isLoading && (
  <div className="text-center py-8">
    <Spinner />
    <p className="mt-4 text-slate-600">Carregando...</p>
  </div>
)}
```

### Empty State

```tsx
{items.length === 0 && (
  <div className="text-center py-12">
    <FolderOpen className="w-12 h-12 text-slate-300 mx-auto" />
    <h3 className="mt-4 font-medium">Nenhum item</h3>
    <p className="text-sm text-slate-500">Crie o primeiro</p>
    <Button size="sm" className="mt-4">
      Criar
    </Button>
  </div>
)}
```

### Error State

```tsx
{error && (
  <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
    <p className="font-medium text-red-700">
      ✕ {error}
    </p>
  </div>
)}
```

### Success State (Toast)

```tsx
{success && (
  <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded animate-in">
    <p className="font-medium text-green-700">
      ✓ Salvo com sucesso
    </p>
  </div>
)}
```

---

## 🚀 Performance de UX

### O que é Bom

- Transições 200-300ms (rápido, não instantâneo)
- Feedback imediato (< 100ms)
- Animações suaves (60fps)
- Sem layout shift
- Tons de cinza ao carregar

### O que é Ruim

- Transições > 500ms (lento)
- Sem feedback (usuário pensa que travou)
- Animations que causam lag
- Layout shift ao carregar dados
- Cores piscando

---

## 📋 Checklist UX/UI

### Antes de Mergear

- [ ] Todos os estados testados (hover, active, focus, disabled)
- [ ] Mobile testado (responsive)
- [ ] Dark mode testado
- [ ] Acessibilidade check (tab navigation)
- [ ] Mensagens claras (sem "erro" genérico)
- [ ] Sem poluição visual
- [ ] Espaçamento consistente
- [ ] Tipografia escalada
- [ ] Cores semânticas
- [ ] Transições < 300ms

---

## 📚 Referências

- [Nielsen's 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Gestalt Principles](https://www.interaction-design.org/literature/article/gestalt-principles)
- [WCAG Accessibility](https://www.w3.org/WAI/WCAG21/quickref/)
- [Material Design](https://material.io/design)
- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/)

---

**Lembre-se**: Design bom é invisível. O usuário não pensa "que design legal", pensa "isso é fácil de usar".

✨ **Keep it simple, make it work, make it beautiful - in that order**
