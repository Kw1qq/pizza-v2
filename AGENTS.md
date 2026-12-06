# Repository Guidelines

## Stack and layout

Use React, strict TypeScript, TanStack Start and Query, Mantine, Lucide, React Hook Form, Zod, Axios, and Zustand.

- `src/app` holds the router, QueryClient factory, and Mantine theme. TanStack generates `src/app/routeTree.gen.ts` from the route files.
- `src/routes` holds file-based routes and their implementation. `src/routes/-layout` holds site-wide layout components.
- Reserve `src/shared` for UI components used across pages. Put reusable functions in `src/utils`, Zustand stores in `src/store`, and static assets in `src/assets`.
- Use the `@/` alias for imports that would traverse two or more parent directories. Keep nearby imports relative.

## Guides

- Read [Routes, components, and styles](docs/ui.md) when working on routes, layout, or the Mantine theme.
- Read [API, queries, and SSR](docs/data.md) when working on server functions, route loaders, or query caching.

## Development and verification

- Use Node.js 22.22.2+ in the 22 series or 24.15+. Run `npm ci`, then `npm run dev` and open `http://localhost:3003`.
- Run `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build`. Use `npm run format` to format and `npm run preview` to serve the build. Prettier uses two spaces, single quotes in TypeScript and JSX, and omits semicolons.
- Smoke-test affected routes in the browser or through SSR. Use a mock backend for payment and cancellation checks. The project has no automated test runner or coverage threshold.

## Commits and pull requests

- Review the diff and commit completed changes in focused groups. Use prefixes such as `feat(api):`, `refactor(app):`, `chore(css):`, and `docs:`. Check the working tree after committing.
- Ask for clarification when scope or behavior is unclear. Push on request to the confirmed branch and repository.
- In pull requests, summarize the changes and verification, link relevant issues, and include screenshots for visible UI changes.
