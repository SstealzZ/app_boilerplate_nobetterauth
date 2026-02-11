# AGENTS.md - Coding Guidelines for app_boilerplate_nobetterauth

This repository contains a full-stack boilerplate with FastAPI backend and React 19 frontend.

## Architecture and Code Quality Rules

### Core Principles

**Microservice Architecture**
- Prefer microservice patterns where possible
- Decouple services and components
- Use clear API contracts between services

**File Size Limits**
- Maximum 400 lines per file
- Split large files into smaller, focused modules
- One class/component per file when possible

**Control Flow**
- No "if forests" - avoid deeply nested conditionals
- Maximum 2-3 levels of nesting
- Use early returns, guard clauses, and decomposition

**Code Style**
- Clean, professional code only
- Self-documenting code with clear naming
- NO inline comments allowed (use docstrings instead)
- NO emojis in code, comments, or documentation

**Documentation Requirements**
- Every function MUST have a docstring in English
- Docstrings should explain the "why", not the "what"
- Keep docstrings concise and professional
- No emoji or informal language in docstrings

## Project Structure

```
/
├── back/           # FastAPI Python backend
│   ├── main.py     # Main FastAPI application
│   └── requirements.txt
└── front/          # React 19 + TypeScript + Vite frontend
    ├── src/
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── package.json
    └── vite.config.ts
```

## Build/Lint/Test Commands

### Frontend (`front/`)

**This project uses Bun as the package manager.**

```bash
cd front
bun dev           # Start Vite dev server
bun run build     # Build for production (tsc + vite build)
bun run lint      # Run ESLint on all files
bun run preview   # Preview production build
```

**Install dependencies:**
```bash
cd front && bun install
```

**Run single file lint:**
```bash
cd front && bunx eslint src/App.tsx
```

### Backend (`back/`)

```bash
cd back
# Start development server
python main.py
# Or with uvicorn directly
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Code Style Guidelines

### Frontend (TypeScript/React)

**Imports:**
- Use explicit `.tsx` extensions for component imports
- Use path aliases from `/` for assets (e.g., `/vite.svg`)
- Group imports: React first, then libraries, then local files

```typescript
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
```

**Formatting:**
- No semicolons (enforced by ESLint)
- Single quotes for strings
- 2-space indentation
- Trailing commas in multiline objects/arrays

**Types:**
- Use explicit TypeScript types (strict mode enabled)
- Prefer `interface` for object shapes
- Use React.FC sparingly; prefer direct function declarations
- Never use `any` - use `unknown` if type is uncertain

```typescript
// Preferred
interface UserProps {
  name: string
  age: number
}

function UserCard({ name, age }: UserProps) {
  return <div>{name}</div>
}
```

**Naming Conventions:**
- PascalCase for components and types/interfaces
- camelCase for variables, functions, and hooks
- UPPER_SNAKE_CASE for constants

**React Patterns:**
- Use function components with hooks
- Prefer `useState` for simple state
- Use StrictMode (already configured in main.tsx)
- Prefix event handlers with `handle` (e.g., `handleClick`)

**Error Handling:**
- Use try/catch for async operations
- Prefer early returns over nested conditionals
- Always provide meaningful error messages

### Backend (Python)

**Style:**
- Follow PEP 8 conventions
- Use double quotes for docstrings
- Maximum line length: 100 characters

**Imports:**
- Group imports: stdlib, third-party, local
- Use absolute imports
- Sort imports alphabetically within groups

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
```

**Naming Conventions:**
- snake_case for functions and variables
- PascalCase for classes (Pydantic models)
- UPPER_SNAPE_CASE for constants

**Type Hints:**
- Use type hints for all function parameters and returns
- Use Pydantic models for request/response schemas
- Use `async def` for all endpoint handlers

```python
class HealthResponse(BaseModel):
    status: str
    version: str

@app.get("/health", response_model=HealthResponse)
async def health_check() -> HealthResponse:
    """Health check endpoint"""
    return HealthResponse(status="ok", version="0.1.0")
```

**Error Handling:**
- Use FastAPI's HTTPException for HTTP errors
- Log errors with context before raising
- Validate input using Pydantic models

**Docstrings:**
- Use triple-quoted docstrings for modules and functions
- Keep docstrings concise but descriptive
- MUST be written in English only
- NO emojis or informal language

## Tailwind CSS v4

- Use Tailwind v4 syntax (CSS-first configuration)
- Import in CSS: `@import "tailwindcss"`
- Use utility classes directly in JSX
- Custom styles go in `index.css` using `@theme` or standard CSS

## ESLint Configuration

The project uses:
- `@eslint/js` recommended rules
- `typescript-eslint` recommended rules
- `eslint-plugin-react-hooks` recommended rules
- `eslint-plugin-react-refresh` for Vite fast refresh

## Dependencies

**Frontend key deps:**
- React 19
- TypeScript ~5.9
- Vite 8 (beta)
- Tailwind CSS 4

**Backend key deps:**
- FastAPI 0.128
- Pydantic 2
- Uvicorn 0.40

## Git Workflow

- Work on feature branches
- Commit messages should be descriptive
- Ensure `bun run lint` passes before committing frontend changes
