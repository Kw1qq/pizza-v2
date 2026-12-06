# API, queries, and SSR

## Server functions

- Group requests in `src/api/<entity>/<operation>/`. Pair each TanStack Start server function with a matching `*-query-options.ts` or `*-mutation-options.ts` file.
- Keep Axios calls in server functions through `src/api/client.server.ts`. Use the `.server.ts` suffix for server-only modules and Zod for server-function inputs. Keep types near their operation, at the entity level when shared, or in `src/api/types` when shared across entities.
- Use the entity's query-key factory for query options, cache lookups, and invalidation. Copy `.env.example` to `.env.local` to override `VITE_API_BASE_URL`, and treat all `VITE_*` values as public.

## Route loading and caching

- Create an isolated QueryClient per router instance in `src/app/router.ts` using `src/app/query-client.ts`. Keep the TanStack Router SSR Query integration in the router factory.
- In route loaders, use `context.queryClient.query(options)` to populate the query cache. Read the data in the route component with `useSuspenseQuery(options)` using the same options. The home route handles request failures through its `errorComponent`.
- Router preloads on intent after 100 ms. Its navigation and preload stale times are both zero, so TanStack Query controls data freshness.
- The default query stale time is 30 seconds. Unused browser cache entries expire after 10 minutes. By default, stale active queries refetch on reconnect. Window focus does not trigger a refetch.
- Queries retry once in the browser. Queries during SSR and mutations have retries disabled.
- Keep resource-specific settings in the operation's options. The catalog is fresh for 60 seconds. Order details, order history, and order totals have a stale time of zero. Order details and history refetch on window focus.

## Catalog data

- Render product photos from the catalog response's `img` field. Keep absolute image URLs as supplied and resolve relative paths against the configured backend. A path beginning with `/static/` resolves under the API base, such as `/api/static/images/…`.
- Keep bundled assets for site artwork such as the logo and promo banner. Show the catalog error state when its initial request fails.
