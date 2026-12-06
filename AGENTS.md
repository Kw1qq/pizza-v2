# Repository Guidelines

## Stack & Application Setup

Use React, strict TypeScript, TanStack Start and Query, Mantine, Lucide, React Hook Form, Zod, Axios, and Zustand.

- `src/app/router.ts` creates the router and calls `src/app/query-client.ts` for an isolated QueryClient. TanStack generates `src/app/routeTree.gen.ts`.
- In `src/app/theme`, put Mantine colors in `palette.ts`, component defaults in `components.ts`, and component CSS overrides in `styles-components/*.module.css`. Compose the theme in `theme.ts` and pass it to the root `MantineProvider`.
- Put utility functions in `src/utils`, Zustand stores in `src/store`, and static assets in `src/assets`.

## Routes & Components

The home page is `src/routes/index.tsx`. Give other routes their own directory with `index.tsx`, an optional `route.tsx` for a layout, and `-components` for page-local UI. Put site-wide layout in `src/routes/-layout` and UI reused across pages in `src/shared`. Directories prefixed with `-` are skipped by the route generator.

Use named function declarations, PascalCase component names, and kebab-case filenames. Give each component its own folder, such as `header/` with `header.tsx`, `header.module.css`, and an `index.ts` re-export.

## API Conventions

Group requests in `src/api/<entity>/<operation>/`. Pair `<operation>.ts`, a TanStack Start server function, with `<operation>-query-options.ts` or `<operation>-mutation-options.ts`. Keep types near the operation, at the entity level when shared, or in `src/api/types` for cross-entity types. Centralize query keys in an entity-level factory for lookups and invalidation. Use `src/api/client.server.ts` for Axios and the `.server.ts` suffix for server-only modules. Validate inputs with Zod.

## Development & Verification

- Use Node.js 22.22.2+ in the 22 series or 24.15+. Run `npm ci`, then `npm run dev` for Vite on port 3000.
- Run `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build`. Use `npm run format` to format and `npm run preview` to serve the build. Prettier uses two spaces, single quotes, and no semicolons.
- There is no automated test runner or coverage threshold. Smoke-test affected routes and mock payment or cancellation calls. Override `VITE_API_BASE_URL` in `.env.local` using `.env.example`. Treat `VITE_*` values as public.

## Commits & Pull Requests

Ask for clarification when scope or behavior is unclear. Make focused commits using prefixes such as `feat(api):` and `refactor(app):`. When asked to push, use the confirmed branch and repository. In PRs, summarize the change and checks, link relevant issues, and include screenshots for visible UI changes.
