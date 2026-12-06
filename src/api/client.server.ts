import { getCookie } from '@tanstack/react-start/server'
import axios from 'axios'
import { z } from 'zod'

const apiBaseUrl = z
  .url({ protocol: /^https?$/ })
  .default('https://juniorsbootcamp.ru/api')
  .parse(import.meta.env.VITE_API_BASE_URL)

const apiErrorSchema = z.object({ reason: z.string(), success: z.literal(false) })

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  headers: { 'x-application': 'web' },
  maxRedirects: 0,
  timeout: 10_000
})

apiClient.interceptors.response.use(undefined, (error: unknown) => {
  if (!axios.isAxiosError(error)) throw error

  const body = apiErrorSchema.safeParse(error.response?.data)
  const status = error.response?.status

  throw new Error(body.success ? body.data.reason : `Ошибка API${status ? ` (${status})` : ''}`)
})

export function getSessionHeaders() {
  const sessionToken = getCookie('session_token')

  return sessionToken ? { Cookie: `session_token=${encodeURIComponent(sessionToken)}` } : undefined
}
