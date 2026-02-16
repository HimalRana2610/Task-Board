# Task Board Project Overview

## What This Project Is

This is a frontend-only Task Board built with Next.js (App Router). It uses localStorage/sessionStorage for persistence and does not rely on a backend.

## Key Features

- Static login flow with hardcoded credentials and remember-me storage
- Protected board route with logout
- Task CRUD with fields: title, description, priority, due date, tags, created at
- Drag-and-drop across Todo, Doing, Done
- Search, priority filter, and due date sorting (empty due dates last)
- Action feed (create, edit, move, delete)

## How State Is Managed

- Board state is maintained by a reducer in `lib/boardReducer.ts`.
- UI state and derived data live in `app/board/page.tsx` using hooks.
- Storage is handled as a side effect in `hooks/useBoard.ts` with safe hydration.
- Auth state is handled in `hooks/useAuth.ts` with localStorage/sessionStorage.

## App Structure

- `app/login/page.tsx`: Login screen and validation
- `app/board/page.tsx`: Board UI, filters, and modals
- `components/`: Reusable UI elements (columns, cards, forms, modals)
- `hooks/`: State and persistence hooks
- `lib/`: Types, reducer, storage helpers, and utilities

## Cleanup I Performed

To remove unnecessary files and dependencies, I did the following:

1. Removed build artifacts and local install folders
   - `.next/`
   - `node_modules/`

2. Removed test files and config
   - `__tests__/`
   - `jest.config.mjs`
   - `jest.setup.ts`

3. Removed default public assets
   - `public/*.svg`

4. Removed test-related dependencies and scripts
   - Removed `test` script from `package.json`
   - Removed Jest dependencies from `package.json`
   - Removed Jest types from `tsconfig.json`

## How You Can Repeat The Cleanup

Run these steps in PowerShell from the project root:

```powershell
Remove-Item -Recurse -Force .next, node_modules, __tests__
Remove-Item -Force jest.config.mjs, jest.setup.ts
Remove-Item -Force public\*.svg
```

Then update `package.json` and `tsconfig.json` to remove test-related entries.

## Reinstalling Dependencies Later

If you need dependencies again:

```bash
npm install
```
