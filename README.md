# Staffroom – Employee Management System

React + TypeScript + Vite. Mock REST API via json-server (`db.json`).

## Run
```
npm install
npx playwright install chromium   # once, for e2e
npm run api    # terminal 1 -> http://localhost:3001
npm run dev    # terminal 2 -> http://localhost:5173
```
Login: `admin@company.com` / `admin123` (demo only; the check is client-side).

## Test
```
npm test       # Vitest: API, form, table
npm run e2e    # Playwright (starts API + dev server automatically)
```
The e2e "add employee" test writes to `db.json`; restore it with git to reset.

## Where each topic lives
- Context + useReducer: `context/AuthContext.tsx`
- Custom hooks: `hooks/useFetch.ts`, `hooks/useDebounce.ts`
- Router, lazy loading, protected routes: `App.tsx`, `components/ProtectedRoute.tsx`
- Fetch/REST: `api.ts`
- React Hook Form: `components/EmployeeForm.tsx`
- Performance: lazy pages, debounced search, server-side pagination, `memo` in `StatCards`
