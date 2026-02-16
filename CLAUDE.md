# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an AI-Powered Knowledge System (Obsidian-like) built with Next.js. It implements a production-grade modular architecture replicating the Obsidian UI with integrated AI-powered knowledge management features. Future integration includes AI RAG backend, knowledge graph visualization, and real-time AI assistant.

## Architecture Philosophy

This project follows **Feature-Driven Modular Architecture (FDMA)** with clean separation of UI, state, API, and feature logic. All code must be structured, never ad-hoc or unstructured.

## Tech Stack (STRICTLY ENFORCED)

- **Next.js App Router** (only)
- **JSX/JavaScript** (file format: .jsx)
- **ShadCN UI** (only UI library allowed)
- **TailwindCSS** (styling)
- **TanStack Query** (server state only)
- **Zustand** (client/UI state only)
- **Axios** (API layer - no direct fetch calls)
- **React Resizable Panels** (layout)

Do NOT introduce alternative libraries without explicit approval.

## Folder Structure

```
src/
  app/              # Next.js App Router only - NO feature logic here
  components/
    ui/             # ShadCN components
    common/         # Shared components
    layout/         # Layout components
  features/         # ALL feature logic goes here (isolated modules)
  services/         # API layer (axios configuration)
  store/            # Global Zustand stores
  hooks/            # Shared custom hooks
  lib/              # Utilities
  constants/        # Constants
  types/            # Type definitions and PropTypes
  config/           # Configuration files
```

**Critical Rules:**
- Feature logic MUST stay inside `features/` folder
- NEVER place feature logic inside `app/` directory
- Each feature must be fully isolated with its own: `components/`, `hooks/`, `api/`, `store/` (if needed)

## UI Layout Requirements

The interface replicates Obsidian's structure:
- **Left sidebar:** File explorer
- **Center panel:** Editor
- **Right sidebar:** Properties / AI assistant
- **Top bar:** Navigation

Requirements:
- Dark theme by default
- Fully responsive layout
- Resizable panels (using React Resizable Panels)

## State Management Architecture

**Zustand** (UI state ONLY):
- Sidebar open/close states
- Editor state
- Layout preferences
- Client-side UI interactions

**TanStack Query** (server state ONLY):
- API fetching
- Mutations
- Caching strategies
- Background synchronization

**NEVER mix these responsibilities.**

## API Architecture

All API communication MUST go through `services/axios.ts`:

**Required interceptors:**
- Request interceptor: attach auth token, logging
- Response interceptor: error normalization, global error handling

**Prohibited:** Direct `fetch()` calls anywhere in the codebase.

## Coding Standards

**Required:**
- Small modular files (.jsx format)
- Clear naming conventions
- PropTypes for type checking where needed
- Separation of concerns
- Memoization where needed (avoid unnecessary re-renders)
- Lazy loading for heavy components

**Prohibited:**
- Large monolithic components
- Inline business logic in components
- Duplicate code
- Deep prop drilling
- Unplanned code generation

## Execution Workflow (MANDATORY)

When implementing features, ALWAYS follow this workflow:

1. **Generate a clear step-by-step implementation plan** before writing any code
2. **Store and refer to the plan internally**
3. **Execute tasks incrementally** based on the plan
4. **State which plan step is being executed** before coding
5. **Avoid re-scanning the entire codebase unnecessarily**
6. **Never generate large amounts of code at once**

## Prohibited Practices

- Introducing new libraries without approval
- Modifying the architecture structure
- Placing logic in incorrect layers (e.g., feature logic in `app/`)
- Bypassing the axios API layer
- Writing unplanned code

## Performance Requirements

- Avoid unnecessary re-renders
- Use memoization appropriately
- Implement lazy loading for heavy components
- Keep API calls optimized
- Architecture must support future scalability
