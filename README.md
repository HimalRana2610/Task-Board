# Task Board

A focused task board with a static login flow, local persistence, and drag-and-drop. No backend.

## Features

- Login page with hardcoded credentials and remember-me storage
- Protected routes with logout
- Task CRUD with fields: title, description, priority, due date, tags, created at
- Drag and drop between Todo, Doing, Done
- Search by title, filter by priority, sort by due date (empty last)
- Local persistence with safe hydration and reset confirmation
- Latest actions feed (create, edit, move, delete)

## Credentials

- Email: intern@demo.com
- Password: intern123

## Setup

1. Install dependencies

```bash
npm install
```

2. Run the app

```bash
npm run dev
```

3. Open the app

- http://localhost:3000

## Tests

```bash
npm test
```

## Project Notes

- State management uses a reducer with localStorage persistence for the board.
- Authentication is client-side only, stored in localStorage or sessionStorage based on the remember-me setting.
- Empty or invalid storage is handled safely on load.
- Drag-and-drop is implemented with the native HTML5 API for simplicity.

## File Map

- Login page: app/login/page.tsx
- Board page: app/board/page.tsx
- Board state: hooks/useBoard.ts, lib/boardReducer.ts, lib/boardStorage.ts
- Auth state: hooks/useAuth.ts, lib/authStorage.ts
- Components: components/
- Tests: __tests__/
