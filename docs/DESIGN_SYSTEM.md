# 🎨 Design System - NeutroSaaS v2

Redesign baseado em **Nielsen's 10 Usability Heuristics** + **Princípios de Design**

---

## 🎯 Princípios de Redesign

### 1. **Consistência Visual**
- ✅ Paleta de cores clara e consistente
- ✅ Typography scale definido
- ✅ Espaçamento modular (4px grid)
- ✅ Componentes reutilizáveis com variantes

### 2. **Feedback Visual Clara**
- ✅ Estados (normal, hover, active, disabled, loading)
- ✅ Transições suaves (200-300ms)
- ✅ Animações significativas (não decorativas)
- ✅ Microinterações que guiam o usuário

### 3. **Visual Hierarchy**
- ✅ Tamanhos bem definidos (H1-H6)
- ✅ Pesos de fonte estratégicos
- ✅ Uso inteligente de cores (primária, secundária, neutra)
- ✅ Espaçamento que agrupa elementos

### 4. **Acessibilidade**
- ✅ Contraste WCAG AA mínimo (4.5:1)
- ✅ Focus visible em todos os elementos interativos
- ✅ Sem dependência apenas de cor
- ✅ Textos claros e legíveis

### 5. **Gestalt Principles**
- ✅ Proximidade: Elementos relacionados próximos
- ✅ Similaridade: Mesmo visual = mesmo comportamento
- ✅ Continuidade: Padrões previsíveis
- ✅ Enclosure: Grupos definidos por bordas/cores

---

## 🎨 Paleta de Cores

### Cores Primárias
```
Blue (Primary):
  50:  #EFF6FF
  100: #DBEAFE    ← Backgrounds claros
  200: #BFDBFE
  400: #60A5FA    ← Hover states
  600: #2563EB    ← Primary buttons
  700: #1D4ED8    ← Dark hover
  900: #1E3A8A    ← Very dark

Slate (Neutral):
  50:  #F8FAFC    ← Bg muito claro
  100: #F1F5F9
  200: #E2E8F0    ← Borders
  400: #94A3B8    ← Labels
  500: #64748B    ← Text muted
  700: #334155    ← Text forte
  900: #0F172A    ← Text muito escuro
  950: #020617    ← Dark mode bg
```

### Cores Semânticas
```
Success:  #10B981 (Green)
Warning:  #F59E0B (Amber)
Error:    #EF4444 (Red)
Info:     #3B82F6 (Blue)
```

### Dark Mode
```
bg-dark:     #0F172A (Slate 900)
surface:     #1E293B (Slate 800)
border:      #334155 (Slate 700)
text:        #F1F5F9 (Slate 100)
text-muted:  #94A3B8 (Slate 400)
```

---

## 📐 Tipografia

### Escala
```
H1: 48px / 1.2  / font-black    (Títulos principais)
H2: 36px / 1.2  / font-bold     (Títulos seções)
H3: 24px / 1.3  / font-bold     (Subtítulos)
H4: 20px / 1.4  / font-semibold (Labels fortes)
Body: 16px / 1.5 / font-normal  (Texto padrão)
Small: 14px / 1.5 / font-normal (Texto secundário)
Label: 12px / 1.4 / font-medium (Labels, badges)
```

### Pesos
```
Font-thin:      100 (Raro)
Font-light:     300 (Textos claros)
Font-normal:    400 (Corpo)
Font-medium:    500 (Labels, ênfase modesta)
Font-semibold:  600 (Ênfase forte)
Font-bold:      700 (Títulos)
Font-extrabold: 800 (Titles muito grandes)
Font-black:     900 (H1, logos)
```

---

## 🎛️ Componentes com Estados

### Button
```
Estados:
  ✓ Normal    → cor primária, sem shadow
  ✓ Hover     → cor mais escura, pequena shadow
  ✓ Active    → cor bem escura
  ✓ Focus     → ring-2 ring-offset-2
  ✓ Disabled  → cinza, sem cursor
  ✓ Loading   → spinner inline

Variantes:
  • primary   → bg-blue-600 text-white
  • secondary → bg-slate-100 text-slate-900
  • danger    → bg-red-600 text-white
  • ghost     → transparent, underline on hover
```

### Input/FormInput
```
Estados:
  ✓ Normal     → border-2 border-slate-200
  ✓ Focus      → border-blue-600, ring-2
  ✓ Error      → border-red-500, error text
  ✓ Disabled   → bg-slate-50, sem input

Features:
  ✓ Label clara
  ✓ Placeholder sugestivo
  ✓ Ícone esquerdo
  ✓ Helper text / Error text
  ✓ Character counter (se relevante)
```

### Card
```
Variantes:
  ✓ Default   → raised, subtle shadow
  ✓ Outlined  → border claro
  ✓ Flat      → sem border nem shadow
  ✓ Interactive → shadow on hover

Estados:
  ✓ Normal    → bg-white
  ✓ Hover     → shadow maior
  ✓ Selected  → border ring
```

### Badge/StatusBadge
```
Status:
  ✓ Active    → 🟢 Green
  ✓ Paused    → 🟡 Amber
  ✓ Completed → 🔵 Blue
  ✓ Error     → 🔴 Red

Design:
  • Dot colorido + texto
  • Texto sempre claro
  • Background sutilmente tintado
```

---

## 🛠️ Microinterações

### Transições
```
Rápidas (200ms):   Hover, focus estados
Normal (300ms):    Color changes, fade in/out
Suave (400ms):     Modal opens, large scale changes
Bounce (500ms):    Celebratory animations
```

### Feedback Visual
```
✓ Hover       → Mudança sutil de background/shadow
✓ Click       → Escala pequena (98%) + release
✓ Focus       → Ring colorido ao redor
✓ Error       → Shake animation + ícone
✓ Success     → Check mark + confetti (delicada)
✓ Loading     → Spinner com label "Carregando..."
```

---

## 📱 Layout & Espaçamento

### Breakpoints
```
xs: 0px       (Mobile)
sm: 640px     (Small mobile)
md: 768px     (Tablet)
lg: 1024px    (Desktop)
xl: 1280px    (Large desktop)
2xl: 1536px   (Very large)
```

### Espaçamento (4px base)
```
1:  4px     (tight)
2:  8px     (compact)
3:  12px    (normal)
4:  16px    (comfortable)
6:  24px    (generous)
8:  32px    (very generous)
12: 48px    (sections)
16: 64px    (major sections)
```

---

## 🌙 Dark Mode

### Estratégia
```
✓ Paleta invertida sem perder contraste
✓ Transição suave entre light/dark (200ms)
✓ Mesmos componentes, cores diferentes
✓ Sem perda de acessibilidade
```

### Cores em Dark Mode
```
Text:       Slate 100 (bright)
Muted:      Slate 400 (dimmed)
Border:     Slate 700 (subtle)
BG:         Slate 950 (deep)
Surface:    Slate 900 (raised)
Primary:    Blue 400 (adjusted for dark)
```

---

## ✨ Melhorias Implementadas

### Sidebar
- ✅ Navegação mais clara com ícones e labels bem separados
- ✅ Hover states bem definidos
- ✅ User profile section melhor apresentado
- ✅ Logout button com cor de aviso
- ✅ Transições suaves entre states
- ✅ Dark mode support nativo

### Buttons
- ✅ Estados visuais claros (normal, hover, active)
- ✅ Variantes (primary, secondary, danger)
- ✅ Loading state com spinner
- ✅ Disabled state desabilitado visualmente
- ✅ Focus ring para acessibilidade

### Forms
- ✅ Labels claros e associados
- ✅ Error messages à vista
- ✅ Focus states com ring
- ✅ Ícones para ajudar contexto
- ✅ Helper text para orientar

### Cards
- ✅ Elevação clara (subtle shadow)
- ✅ Hover states elevam mais
- ✅ Padding consistente
- ✅ Divide clear content

### Status Badges
- ✅ Cores baseadas em semântica
- ✅ Ícones + texto para clareza
- ✅ Backgrounds tintados para contexto
- ✅ Sem dependência só de cor

---

## 🎯 Heurísticas Nielsen Aplicadas

| # | Heurística | Aplicação |
|----|-----------|-----------|
| 1 | System visibility | Loading states, error messages, feedback claro |
| 2 | Match system and real world | Linguagem do usuário, ícones reconhecíveis |
| 3 | User control & freedom | Undo/cancel em ações destrutivas |
| 4 | Error prevention | Validação em tempo real, exemplos |
| 5 | Error recovery | Mensagens claras sobre o erro é com sugestões |
| 6 | Recognition vs recall | Ícones + labels, consistent placement |
| 7 | Flexibility | Shortcuts para usuários experientes (futura) |
| 8 | Aesthetic & minimalist | Clean layout, sem poluição visual |
| 9 | Error diagnosis | Mensagens de erro específicas, não genéricas |
| 10 | Help & documentation | Tooltips, helper text, documentação inline |

---

## 🔍 Checklist de Qualidade

- ✅ Contraste WCAG AA em todo o site
- ✅ Focus visible em elementos interativos
- ✅ Transições suaves e significativas
- ✅ Cores semânticas (não só cor)
- ✅ Feedback visual em todos os estados
- ✅ Espaçamento consistente
- ✅ Typography clara e legível
- ✅ Dark mode totalmente suportado
- ✅ Microinterações intuitivas
- ✅ Performance de animações (60fps)

---

**Philosophia**: Beleza através da clareza. Cada elemento serve um propósito e comunica algo ao usuário.
