# Repository Guidelines

## Project Structure & Module Organization

- `src/app` holds the TanStack router, the per-router QueryClient factory, and the Mantine theme. Make route changes in `src/routes` and let TanStack regenerate `src/app/routeTree.gen.ts`.
- `src/routes/index.tsx` is the home page. Give each new route its own directory with `index.tsx`, an optional `route.tsx` for a layout, and `-components` for page-local components. Put site-wide layout components in `src/routes/-layout` and reusable UI in `src/shared`.
- Put reusable functions in `src/utils`, Zustand stores in `src/store`, and static assets in `src/assets`.
- Group API operations by entity and operation in `src/api`, for example `pizzas/get-pizza-catalog`. Pair each TanStack Start server function with its query or mutation options. Use the entity's query-key factory and keep Axios access in `src/api/client.server.ts`.

## Build, Test & Development Commands

Use Node.js 22.22.2 or newer in the 22 series, or Node.js 24.15 or newer.

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts the Vite development server on port 3000.
- `npm run build` builds the client and SSR bundles. `npm run preview` serves the build locally.
- `npm run typecheck`, `npm run lint`, and `npm run format:check` check TypeScript, ESLint, and Prettier. Use `npm run format` to apply formatting.

## Coding Style & Naming

Use strict TypeScript and named function declarations for React components. Prettier uses two spaces, single quotes in TypeScript and JSX, and omits semicolons. Use kebab-case filenames and PascalCase component names. Give UI components a directory with `component.tsx`, `component.module.css`, and an `index.ts` re-export. Keep Mantine overrides in `src/app/theme/styles-components`.

## Testing Guidelines

The repository currently has no automated test runner or coverage threshold. Run the checks and build before opening a PR. Smoke-test affected routes in the browser or through SSR. Use a mock backend for payment and cancellation checks.

## Local API Configuration

Copy `.env.example` to `.env.local` to override `VITE_API_BASE_URL`. Keep credentials out of `VITE_*` variables and checked-in files.

## Commits & Pull Requests

Keep commits focused and follow existing prefixes such as `feat(api):`, `refactor(app):`, and `chore:`. For PRs, summarize the change and verification, link the issue when available, and include screenshots for visible UI changes.
