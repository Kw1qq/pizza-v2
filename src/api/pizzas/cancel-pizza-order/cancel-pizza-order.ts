import { createServerFn } from '@tanstack/react-start'

import type { PizzaOrderResponse } from '../types'

import { apiClient, getSessionHeaders } from '../../client.server'
import { pizzaOrderIdSchema } from '../types'

export const cancelPizzaOrder = createServerFn({ method: 'POST' })
  .validator(pizzaOrderIdSchema)
  .handler(async ({ data }) => {
    const response = await apiClient.patch<PizzaOrderResponse>(
      `/pizzas/orders/${encodeURIComponent(data.orderId)}/cancel`,
      undefined,
      { headers: getSessionHeaders() }
    )

    return response.data
  })
