import { createServerFn } from '@tanstack/react-start'

import type { PizzaOrderResponse } from '../types'

import { apiClient, getSessionHeaders } from '../../client.server'
import { pizzaOrderIdSchema } from '../types'

export const getPizzaOrder = createServerFn({ method: 'GET' })
  .validator(pizzaOrderIdSchema)
  .handler(async ({ data }) => {
    const response = await apiClient.get<PizzaOrderResponse>(
      `/pizzas/orders/${encodeURIComponent(data.orderId)}`,
      { headers: getSessionHeaders() }
    )

    return response.data
  })
