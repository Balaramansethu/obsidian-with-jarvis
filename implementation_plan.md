# Obsidian UI Implementation Plan

## 1. Goal
Transform existing dashboard into an Obsidian-style workspace using ShadCN UI, TailwindCSS, and react-resizable-panels.

## 2. Component Architecture
File Path: `src/components/layout/`
- `AppShellLayout.jsx`: Main wrapper using `ResizablePanelGroup`.
- `LeftSidebar.jsx`: File explorer, folders, files list.
- `EditorPanel.jsx`: Central editing area, tabs, breadcrumbs.
- `RightSidebar.jsx`: Properties, tags, backlinks, AI assistant placeholder.
- `TopNavbar.jsx`: Minimal header, window controls approximation.

## 3. UI/UX Specifications
- **Theme**: Dark mode default (already set).
- **Layout**:
  - Top Bar: Fixed height (~40-48px).
  - Main Area: 3-column resizable.
    - Left: ~250px default, collapsible.
    - Center: Flex grow.
    - Right: ~300px default, collapsible.
- **Styling**:
  - Borders: Thin, subtle (`border-border`).
  - Backgrounds: `bg-background`, `bg-sidebar` (if available) or `bg-muted/10`.
  - Typography: Sans-serif, clean.

## 4. Execution Steps

### Step 4.1: Add Resizable Component
- Create `src/components/ui/resizable.jsx` if it doesn't exist, using `react-resizable-panels`.

### Step 4.2: Create Layout Components
- `TopNavbar.jsx`: Minimal flex header.
- `LeftSidebar.jsx`: Mock file tree.
- `RightSidebar.jsx`: Mock properties/AI.
- `EditorPanel.jsx`: Mock editor area.

### Step 4.3: Create AppShellLayout
- Compose components using `src/components/ui/resizable.jsx`.
- Handle responsiveness (min sizes, collapsible).

### Step 4.4: Migrate Dashboard Page
- Modify `src/app/dashboard/page.jsx`.
- Replace current `SidebarProvider` structure with `AppShellLayout`.
- Remove `ChartAreaInteractive`, `DataTable`, `SectionCards` references.

### Step 4.5: Cleanup
- Remove unused components and files as requested.
