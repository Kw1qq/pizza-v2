import { createServerFn } from '@tanstack/react-start'

import { apiClient, getSessionHeaders } from '@/api/client.server'

import type { PizzaOrder } from '../types'

interface GetPizzaOrdersResponse {
  orders: PizzaOrder[]
  reason?: string
  success: true
}

export const getPizzaOrders = createServerFn({ method: 'GET' }).handler(async () => {
  const response = await apiClient.get<GetPizzaOrdersResponse>('/pizzas/orders', {
    headers: getSessionHeaders()
  })

  return response.data
})
