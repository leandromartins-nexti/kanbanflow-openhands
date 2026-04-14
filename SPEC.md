# Kanban Task Manager - Specification Document

## 1. Project Overview

**Project Name:** KanbanFlow  
**Project Type:** React Web Application  
**Core Functionality:** A Kanban-style task management board with drag-and-drop functionality, allowing users to organize tasks across customizable columns with priority tracking and deadline management.  
**Target Users:** Individual developers, small teams, and professionals looking for a lightweight, offline-capable task management solution.

---

## 2. UI/UX Specification

### Layout Structure

**Page Sections:**
- **Header:** Fixed top navigation with app logo/title, dark mode toggle, and "Add Column" button
- **Main Board Area:** Horizontal scrollable container with Kanban columns
- **Modal Overlay:** For task creation/editing and column editing

**Grid/Flex Layout:**
- Board: Horizontal flex container with gap-4
- Columns: Fixed width (320px), vertical flex with scroll
- Cards: Full column width with vertical spacing

**Responsive Breakpoints:**
- Mobile (< 640px): Single column view with horizontal swipe navigation
- Tablet (640px - 1024px): 2 columns visible with horizontal scroll
- Desktop (> 1024px): All columns visible, horizontal scroll if needed

### Visual Design

**Color Palette - Dark Mode (Default):**
- Background Primary: `#0f0f0f` (near black)
- Background Secondary: `#1a1a1a` (card/column background)
- Background Tertiary: `#262626` (elevated elements)
- Border: `#333333`
- Text Primary: `#f5f5f5`
- Text Secondary: `#a3a3a3`
- Text Muted: `#737373`
- Accent Primary: `#10b981` (emerald green - actions)
- Accent Secondary: `#3b82f6` (blue - info)
- Priority High: `#ef4444` (red)
- Priority Medium: `#f59e0b` (amber)
- Priority Low: `#22c55e` (green)
- Drag Active: `#7c3aed` (purple glow)

**Color Palette - Light Mode:**
- Background Primary: `#fafafa`
- Background Secondary: `#ffffff`
- Background Tertiary: `#f5f5f5`
- Border: `#e5e5e5`
- Text Primary: `#171717`
- Text Secondary: `#525252`
- Text Muted: `#a3a3a3`
- (Accents remain the same)

**Typography:**
- Font Family: `"Outfit", sans-serif` (headings), `"DM Sans", sans-serif` (body)
- Header Title: 24px, font-weight 700
- Column Title: 16px, font-weight 600
- Card Title: 14px, font-weight 500
- Card Description: 13px, font-weight 400
- Small Text: 12px, font-weight 400

**Spacing System:**
- Base unit: 4px
- Card padding: 16px
- Column padding: 12px
- Board padding: 24px
- Gap between cards: 12px
- Gap between columns: 16px

**Visual Effects:**
- Card shadow: `0 2px 8px rgba(0, 0, 0, 0.3)`
- Card hover: scale(1.02), enhanced shadow
- Dragging card: scale(1.05), purple glow shadow, opacity 0.9
- Drop zone highlight: dashed border, subtle background change
- Modal backdrop: rgba(0, 0, 0, 0.7) with blur
- Transitions: all 200ms ease-out

### Components

**Header:**
- Logo/Title (left)
- Dark/Light mode toggle (center-right)
- Add Column button (right)
- Height: 64px

**Column:**
- Editable title (click to edit)
- Task count badge
- Delete column button (hover reveal)
- Add task button at bottom
- Scrollable task list area
- States: default, drag-over (highlighted border)

**Task Card:**
- Title (required, truncated if long)
- Description (optional, 2-line clamp)
- Priority badge (color-coded pill)
- Due date (formatted, overdue = red)
- Edit button (hover reveal)
- Delete button (hover reveal)
- States: default, hover, dragging, drag-over

**Task Modal:**
- Title input
- Description textarea
- Priority dropdown (High/Medium/Low)
- Date picker for due date
- Save/Cancel buttons

**Column Modal:**
- Column name input
- Save/Cancel buttons

---

## 3. Functionality Specification

### Core Features

1. **Board Management**
   - Default 3 columns: "A Fazer", "Em Andamento", "Concluído"
   - Add new custom columns
   - Edit column names (click to edit)
   - Delete columns (with confirmation if has tasks)
   - Reorder columns via drag-and-drop

2. **Task Management**
   - Create new tasks with title (required), description, priority, due date
   - Edit existing tasks
   - Delete tasks
   - Move tasks between columns via drag-and-drop
   - Reorder tasks within same column

3. **Drag-and-Drop**
   - Visual feedback during drag
   - Drop zones highlighted
   - Smooth animations
   - Touch support for mobile

4. **Dark/Light Mode**
   - Toggle in header
   - Persisted in localStorage
   - Smooth transition between modes

5. **Data Persistence**
   - All board data saved to localStorage
   - Auto-save on every change
   - Load data on app initialization

### User Interactions

- **Click column title:** Edit column name inline
- **Click "+" on column:** Open task creation modal
- **Click task card:** Open task edit modal
- **Drag task card:** Move between columns or reorder
- **Drag column header:** Reorder columns
- **Click delete (column/task):** Confirm and delete
- **Click dark mode toggle:** Switch theme

### Data Handling

**Data Structure:**
```json
{
  "columns": [
    {
      "id": "uuid",
      "title": "Column Name",
      "order": 0
    }
  ],
  "tasks": [
    {
      "id": "uuid",
      "columnId": "uuid",
      "title": "Task Title",
      "description": "Description",
      "priority": "high|medium|low",
      "dueDate": "2024-01-15",
      "order": 0,
      "createdAt": "timestamp"
    }
  ],
  "settings": {
    "darkMode": true
  }
}
```

### Edge Cases

- Empty column: Show "Nenhuma tarefa" placeholder
- Long title: Truncate with ellipsis
- Overdue task: Red date indicator
- Delete column with tasks: Confirm dialog
- No columns: Show "Adicionar coluna" prompt

---

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark mode displays correctly with specified colors
- [ ] Light mode displays correctly with specified colors
- [ ] Cards have proper shadows and hover effects
- [ ] Drag feedback shows purple glow
- [ ] Responsive layout works on mobile/tablet/desktop

### Functional Checkpoints
- [ ] Can create, edit, delete columns
- [ ] Can create, edit, delete tasks
- [ ] Drag-and-drop works between columns
- [ ] Drag-and-drop reorders within column
- [ ] Dark/light mode toggle works
- [ ] Data persists after page refresh
- [ ] Default columns appear on first load

### Technical Checkpoints
- [ ] React 18+ with functional components
- [ ] Tailwind CSS for styling
- [ ] @dnd-kit for drag-and-drop
- [ ] localStorage integration works
- [ ] No console errors