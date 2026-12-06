import { createServerFn } from '@tanstack/react-start'

import type { PizzaOrder } from '../types'

import { apiClient, getSessionHeaders } from '../../client.server'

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
