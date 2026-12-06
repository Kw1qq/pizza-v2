import { environmentManager, QueryClient } from '@tanstack/react-query'

export function createQueryClient() {
  const isServer = environmentManager.isServer()

  return new QueryClient({
    defaultOptions: {
      mutations: {
        retry: false
      },
      queries: {
        gcTime: isServer ? Infinity : 10 * 60_000,
        refetchOnReconnect: true,
        refetchOnWindowFocus: false,
        retry: isServer ? false : 1,
        staleTime: 30_000
      }
    }
  })
}
